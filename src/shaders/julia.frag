precision highp float;
precision mediump int;

uniform vec2 uResolution;

uniform vec2 uC;
uniform float uCRotation;
uniform int uRotateScene;
uniform vec2 uPan;
uniform float uViewZoom;
uniform float uZMax;

uniform int uTimeUpdateHue;
uniform float uHueBase;
uniform float uHueMultiplier;
uniform float uHueRange;

uniform float uSaturationBase;
uniform float uSaturationRange;

uniform float uLightnessBase;
uniform float uLightnessRange;

uniform float uGlowIntensity;

uniform vec3 uBaseColor;

uniform int uFractalType;
uniform int uPower;
uniform int uShadingType;
uniform int uOrbitTrap;
uniform float uTrapWidth;
uniform float uTime;

varying vec2 vPos;
varying float vZoom;

vec3 hsl2rgb(float h, float s, float l) {
  // credit anastadunbar @ shadertoy: https://www.shadertoy.com/view/XljGzV
  vec3 rgb = clamp(
    abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0,
    0.0,
    1.0
  );

  return l + s * (rgb - 0.5) * (1.0 - abs(2.0 * l - 1.0));
}

vec2 rot(vec2 v, float a) {
  return vec2(v.x * cos(a) - v.y * sin(a), v.x * sin(a) + v.y * cos(a));
}

const float PI = 3.14159265359;
const int BURNING_SHIP = 1;
const int TRICORN = 2;
const int CELTIC = 3;
const int PHOENIX = 4;
const int LAMBDA = 5;

const float PHOENIX_FACTOR = -0.5;

// Large enough for the smooth iteration count to be continuous
const float SMOOTH_BAILOUT = 65536.0;

// Keeps the brightness close to the unsmoothed count
const float SMOOTH_OFFSET = 6.0;

float getBailout() {
  return uShadingType == 1
    ? SMOOTH_BAILOUT
    : uZMax;
}

float getIterations(float j, float zz) {
  if (uShadingType == 0) return j;

  // Never escaped, so there's nothing to shade
  if (zz <= getBailout()) return 0.0;

  // Bubbles: curves the value within each band
  if (uShadingType == 2) {
    return j - log2(log2(max(zz, 1.0001))) + 4.0;
  }

  // Smooth fractal shading: https://iquilezles.org/articles/msetsmooth/
  // Counted as if points escaped at uZMax, so it shifts the bands smoothly
  float zMax = log(max(uZMax, 1.01));

  return max(j - log(log(zz) / zMax) / log(float(uPower)) + SMOOTH_OFFSET, 0.0);
}

vec2 complexMultiply(vec2 a, vec2 b) {
  return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
}

vec2 complexPower(vec2 z) {
  vec2 squared = complexMultiply(z, z);

  if (uPower == 2) return squared;
  if (uPower == 3) return complexMultiply(squared, z);

  return complexMultiply(squared, squared);
}

vec2 iterate(vec2 z, vec2 previous, vec2 c) {
  if (uFractalType == BURNING_SHIP) return complexPower(abs(z)) + c;
  if (uFractalType == TRICORN) return complexPower(vec2(z.x, -z.y)) + c;

  vec2 power = complexPower(z);

  if (uFractalType == CELTIC) return vec2(abs(power.x), power.y) + c;
  if (uFractalType == PHOENIX) return power + c + PHOENIX_FACTOR * previous;
  if (uFractalType == LAMBDA) return complexMultiply(c, z - power);

  return power + c;
}

// Distance to the axes, which traps orbits into cross-shaped filaments
float trapDistance(vec2 z) {
  return min(abs(z.x), abs(z.y));
}

// x: iteration count, y: closest distance the orbit came to the trap
vec2 fractal(vec2 c, vec2 z) {
  float j, zz;
  float bailout = getBailout();
  float trap = 1e20;
  vec2 previous = vec2(0.0);

  for (int i = 0; i < 256; i++) {
    j = float(i);
    zz = dot(z, z);

    if (zz > bailout) break;

    // The starting point is the pixel itself, which would draw the axes
    if (i > 0) trap = min(trap, trapDistance(z));

    vec2 next = iterate(z, previous, c);

    previous = z;
    z = next;
  }

  return vec2(getIterations(j, zz), trap);
}

float getHue() {
  float hue = uHueBase * uHueRange;

  if (uTimeUpdateHue == 1) {
    hue += uTime * 0.000213;
  }

  return hue;
}

float getSaturation() {
  return uSaturationBase * uSaturationRange;
}

float getLightness() {
  return uLightnessBase * uLightnessRange;
}

void main() {
  vec2 aspect = uResolution.xy / uResolution.y;
  vec2 z = (vPos * aspect + uPan) / uViewZoom * -vZoom;

  if (uRotateScene == 1) {
    z = rot(z, uTime * 0.00025);
  }

  vec2 c = rot(uC, sin(uCRotation * 0.025) * PI * 2.0);

  vec2 result = fractal(c, z);
  float f = result.x;

  float h = fract(getHue() + f * uHueRange * uHueMultiplier);
  float s = getSaturation();
  float l = 0.05 + getLightness() * 0.95;

  vec3 color = hsl2rgb(h, s, l);

  color = mix(uBaseColor, color, clamp(sin(f * 0.016), 0.0, 1.0));

  float n = sin(f * uGlowIntensity * 0.0192);

  // Trap filaments only show where they're brighter than the band glow
  if (uOrbitTrap == 1) {
    n = max(n, exp(-result.y / uTrapWidth) * uGlowIntensity);
  }

  float baseLuma = dot(uBaseColor, vec3(0.2126, 0.7152, 0.0722));

  // Glow lightens a dark base and darkens a light one
  if (baseLuma < 0.5) {
    color += hsl2rgb(h, s, n);
  } else {
    color *= hsl2rgb(h, s, 1.0 - max(n, 0.0));
  }

  gl_FragColor = vec4(color, 1.0);
}
