precision highp float;
precision mediump int;

uniform vec2 uResolution;

uniform vec2 uSceneRotation;
uniform vec2 uCRotated;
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

uniform int uScaleEnabled;

uniform int uPower;
uniform int uSmoothShading;
uniform float uTime;
uniform float uSubBass;
uniform float uBass;
uniform float uLowMid;
uniform float uMid;
uniform float uHighMid;
uniform float uPresence;
uniform float uBrilliance;

varying vec2 vPos;
varying float vScale;

vec3 hsl2rgb(float h, float s, float l) { // credit anastadunbar @ shadertoy: https://www.shadertoy.com/view/XljGzV
  vec3 rgb = clamp(abs(mod(h * 6. + vec3(0.0, 4., 2.), 6.) - 3.) - 1., 0., 1.);

  return l + s * (rgb - .5) * (1. - abs(2. * l - 1.));
}

// Large enough for the smooth iteration count to be continuous
const float SMOOTH_BAILOUT = 65536.;

// Keeps the brightness close to the unsmoothed count
const float SMOOTH_OFFSET = 6.;

float getBailout() {
  return uSmoothShading == 1 ? SMOOTH_BAILOUT : uZMax;
}

float getIterations(float j, float zz) {
  if (uSmoothShading == 0) return j;

  // Never escaped, so there's nothing to shade
  if (zz <= getBailout()) return 0.;

  // Bubbles: curves the value within each band
  if (uSmoothShading == 2) {
    return j - log2(log2(max(zz, 1.0001))) + 4.;
  }

  // Smooth fractal shading: https://iquilezles.org/articles/msetsmooth/
  // Counted as if points escaped at uZMax, so it shifts the bands smoothly
  float zMax = log(max(uZMax, 1.01));

  return max(j - log(log(zz) / zMax) / log(float(uPower)) + SMOOTH_OFFSET, 0.);
}

float julia2(vec2 c, vec2 z) {
  float j, zz;
  float bailout = getBailout();

  for (int i = 0; i < 256; i++) {
    j = float(i);
    zz = dot(z, z);

    if (zz > bailout) break;

    z = vec2(
      (z.x * z.x) - (z.y * z.y),
      2. * z.x * z.y
    ) + c;
  }

  return getIterations(j, zz);
}

float julia3(vec2 c, vec2 z) {
  float j, zz;
  float bailout = getBailout();

  for (int i = 0; i < 256; i++) {
    j = float(i);
    zz = dot(z, z);

    if (zz > bailout) break;

    z = vec2(
      z.x * z.x * z.x - 3. * z.x * z.y * z.y,
      3. * z.x * z.x * z.y - z.y * z.y * z.y
    ) + c;
  }

  return getIterations(j, zz);
}

float julia4(vec2 c, vec2 z) {
  float j, zz;
  float bailout = getBailout();

  for (int i = 0; i < 256; i++) {
    float xx = z.x * z.x;
    float yy = z.y * z.y;
    float xy = z.x * z.y;
    float xxxx = xx * xx;
    float yyyy = yy * yy;

    j = float(i);
    zz = dot(z, z);

    if (zz > bailout) break;

    z = vec2(
      xxxx - 6.0 * xx * yy + yyyy,
      4.0 * xx * xy - 4.0 * xy * yy
    ) + c;
  }

  return getIterations(j, zz);
}

float getHue() {
  float hue = uHueBase * uHueRange;

  if (uTimeUpdateHue == 1) {
    hue += uTime * .000213;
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
  vec2 z = vPos * aspect;

  if (uScaleEnabled == 1) {
    z *= -vScale;
  }

  z = vec2(
    z.x * uSceneRotation.x - z.y * uSceneRotation.y,
    z.x * uSceneRotation.y + z.y * uSceneRotation.x
  );

  vec2 c = uCRotated;

  float f;

  if (uPower == 2) {
    f = julia2(c, z);
  }
  if (uPower == 3) {
    f = julia3(c, z);
  }
  if (uPower == 4) {
    f = julia4(c, z);
  }

  float h = fract(getHue() + (f * uHueRange * uHueMultiplier));
  float s = getSaturation();
  float l = .05 + getLightness() * .95;

  vec3 color = hsl2rgb(h, s, l);

  color = mix(
    vec3(0.),
    color,
    sin(f * .016)
  );

  float n = sin(f * uGlowIntensity * .0192);
  vec3 g = hsl2rgb(h, s, n);
  color += g;

  gl_FragColor = vec4(color, 1.);
}
