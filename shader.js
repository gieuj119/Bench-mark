// Simple vertex & fragment shader strings for WebGL1 (mobile-friendly)
const vertexShaderSrc = `
  attribute vec4 a_position;
  void main() {
    gl_Position = a_position;
  }
`;

const fragmentShaderSrcTemplate = (loops) => `
  precision mediump float;
  uniform float u_time;
  uniform vec2 u_res;
  void main() {
    vec2 uv = (gl_FragCoord.xy / u_res.xy) - 0.5;
    uv.x *= u_res.x / u_res.y;
    float t = u_time * 0.7;
    float r = 0.0;
    // small controlled loop for adjustable load
    for (int i = 0; i < ${loops}; i++) {
      float f = float(i) * 0.2 + 0.5;
      r += abs(sin(t * (0.5 + f) + uv.x * (3.0 + f)));
    }
    float g = abs(sin(t * 0.9 + uv.y * 3.5));
    float b = abs(sin(t * 1.3 + uv.x * uv.y * 6.0));
    r = r / float(${Math.max(1,1)}); // normalize if loops>0
    gl_FragColor = vec4(r, g, b, 1.0);
  }
`;
