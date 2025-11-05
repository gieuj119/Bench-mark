// Mobile-optimized simple WebGL benchmark
const canvas = document.getElementById('gpuCanvas');
const gl = canvas.getContext('webgl', {antialias:false});
const startBtn = document.getElementById('startBtn');
const fpsLabel = document.getElementById('fps');
const resSelect = document.getElementById('resSelect');
const loadRange = document.getElementById('load');

let running = false;
let lastTime = performance.now();
let frames = 0;
let program = null;
let timeLoc = null;
let resLoc = null;

function setCanvasResolution(name) {
  let w;
  if (name === 'low') w = 320;
  else if (name === 'high') w = 640;
  else w = 480;
  // scale for devicePixelRatio but clamp to avoid huge buffers
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(w * dpr *  (window.innerHeight / window.innerWidth));
  canvas.style.width = '100%';
  canvas.style.height = '70vh';
  gl.viewport(0,0,canvas.width,canvas.height);
}

function compileShaders(loopCount) {
  if (!gl) return null;
  // create shader source with small adjustable loop
  const vert = vertexShaderSrc;
  const frag = fragmentShaderSrcTemplate(loopCount);
  function create(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn('Shader compile error:', gl.getShaderInfoLog(s));
    }
    return s;
  }
  const v = create(gl.VERTEX_SHADER, vert);
  const f = create(gl.FRAGMENT_SHADER, frag);
  const p = gl.createProgram();
  gl.attachShader(p,v);
  gl.attachShader(p,f);
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    console.warn('Program link error:', gl.getProgramInfoLog(p));
  }
  return p;
}

function setupProgram() {
  const loops = parseInt(loadRange.value) + 1;
  if (program) {
    try { gl.deleteProgram(program); } catch(e) {}
  }
  program = compileShaders(loops);
  if (!program) return;
  gl.useProgram(program);
  const posBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, 'a_position');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  timeLoc = gl.getUniformLocation(program, 'u_time');
  resLoc = gl.getUniformLocation(program, 'u_res');
}

function render() {
  if (!running) return;
  const now = performance.now();
  const t = now / 1000;
  gl.useProgram(program);
  if (timeLoc) gl.uniform1f(timeLoc, t);
  if (resLoc) gl.uniform2f(resLoc, canvas.width, canvas.height);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

  frames++;
  if (now - lastTime >= 1000) {
    fpsLabel.textContent = 'FPS: ' + frames;
    frames = 0;
    lastTime = now;
  }
  requestAnimationFrame(render);
}

startBtn.addEventListener('click', () => {
  running = !running;
  startBtn.textContent = running ? '⏸ 정지' : '▶ 시작';
  if (running) {
    setCanvasResolution(resSelect.value);
    setupProgram();
    requestAnimationFrame(render);
  }
});

resSelect.addEventListener('change', () => {
  setCanvasResolution(resSelect.value);
  if (running) setupProgram();
});

loadRange.addEventListener('input', () => {
  if (running) setupProgram();
});

// initialize
setCanvasResolution(resSelect.value);
// soft touchstart to avoid mobile context issues
canvas.addEventListener('touchstart', (e)=> e.preventDefault(), {passive:false});
