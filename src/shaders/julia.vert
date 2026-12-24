precision highp float;
precision mediump int;

uniform float uZoom;
uniform float uZoomRange;

attribute vec3 aPosition;

varying vec2 vPos;
varying float vZoom;

float norm(float n, float min, float max) {
  return (n - min) / (max - min);
}

float getZoom() {
  return 1.5 - (uZoom + norm(uZoomRange, uZoom, 2.0));
}

void main() {
  vZoom = getZoom();
  vPos = (gl_Position = vec4(aPosition, 1.0)).xy;
}
