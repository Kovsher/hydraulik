"use client";

import { useEffect, useRef } from "react";
import { reducedMotion } from "@/lib/motion";

/**
 * Light on the floor of a pool, computed the way it really forms. A sheet of light (a fine grid)
 * passes through a moving water surface and each point is bent along the slope of the waves.
 * Where the sheet gets squeezed the light concentrates; where it folds over itself, the
 * overlapping parts add up into the bright curved lines.
 */
const WAVE_COUNT = 7;
const COLUMNS = 320;
const ROWS = 200;
const WORLD_SIZE = 7.5; // world units along the longer side of the canvas

// [direction x * frequency, direction y * frequency, speed, height]
const WAVES = [
  [3.41, 1.35, 0.43, 0.022],
  [-1.77, 3.82, -0.37, 0.019],
  [5.36, -3.07, 0.61, 0.0085],
  [2.42, 6.27, 0.5, 0.0072],
  [-7.46, 3.54, -0.74, 0.0038],
  [8.89, 5.33, 0.86, 0.0024],
  [-4.52, -10.2, 0.92, 0.002],
].flat();

const VERTEX = `
attribute vec2 a;
uniform vec2 uExtent;
uniform float uTime;
uniform vec4 uWaves[${WAVE_COUNT}];
varying float vLight;

void main() {
  // The grid is larger than the canvas so light can drift in from beyond the edges.
  vec2 origin = a * uExtent * 1.25;
  vec2 q = origin + 0.3 * sin(origin.yx * 0.73 + uTime * vec2(0.05, -0.04));
  vec2 slope = vec2(0.0);
  vec3 curve = vec3(0.0); // xx, yy, xy of the surface curvature
  for (int i = 0; i < ${WAVE_COUNT}; i++) {
    vec2 k = uWaves[i].xy;
    float phase = dot(k, q) + uWaves[i].z * uTime;
    slope += uWaves[i].w * k * cos(phase);
    curve -= uWaves[i].w * sin(phase) * vec3(k.x * k.x, k.y * k.y, k.x * k.y);
  }
  curve *= BEND;
  // How much the sheet is squeezed here: 1 is flat water, more is focused light.
  float squeeze = abs((1.0 + curve.x) * (1.0 + curve.y) - curve.z * curve.z);
  vLight = 1.0 - exp(-0.2 / max(squeeze, 0.05));
  gl_Position = vec4((origin + slope * BEND) / uExtent, 0.0, 1.0);
}`.replaceAll("BEND", "1.9");

const FRAGMENT = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying float vLight;

void main() {
  // Deep blue where the light is weak, pale aqua where it is focused. Green never leads blue.
  gl_FragColor = vec4(0.26 * pow(vLight, 1.8), 0.42 * pow(vLight, 1.35), 1.0 * vLight, 1.0);
}`;

const STILL_FRAME = 24;
const MIN_SCALE = 0.6;
const SLOW_FRAME_MS = 26;
const SAMPLE_FRAMES = 45;

function buildGrid() {
  const points = new Float32Array((COLUMNS + 1) * (ROWS + 1) * 2);
  const indices = new Uint16Array(COLUMNS * ROWS * 6);
  let p = 0;
  let n = 0;
  for (let y = 0; y <= ROWS; y++) {
    for (let x = 0; x <= COLUMNS; x++) {
      points[p++] = (x / COLUMNS) * 2 - 1;
      points[p++] = (y / ROWS) * 2 - 1;
      if (x < COLUMNS && y < ROWS) {
        const i = y * (COLUMNS + 1) + x;
        const below = i + COLUMNS + 1;
        indices.set([i, i + 1, below, i + 1, below + 1, below], n);
        n += 6;
      }
    }
  }
  return { points, indices };
}

/** Animated background of the contact band. Without WebGL the band keeps its plain blue background. */
export function WaterCaustics() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { depth: false, stencil: false, powerPreference: "low-power" });
    if (!canvas || !gl) return;

    const still = reducedMotion();
    let scale = Math.min(window.devicePixelRatio || 1, 1.5);
    let program: WebGLProgram | null = null;
    let uExtent: WebGLUniformLocation | null = null;
    let uTime: WebGLUniformLocation | null = null;
    let raf = 0;
    let visible = false;
    let last = 0;
    let spent = 0;
    let frames = 0;

    const init = () => {
      program = gl.createProgram();
      if (!program) return;
      for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
        const shader = gl.createShader(type);
        if (!shader) return;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
        gl.deleteShader(shader);
      }
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error("[water]", gl.getProgramInfoLog(program));
        gl.deleteProgram(program);
        program = null;
        return;
      }
      gl.useProgram(program);

      const { points, indices } = buildGrid();
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
      const a = gl.getAttribLocation(program, "a");
      gl.enableVertexAttribArray(a);
      gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);

      gl.uniform4fv(gl.getUniformLocation(program, "uWaves"), WAVES);
      uExtent = gl.getUniformLocation(program, "uExtent");
      uTime = gl.getUniformLocation(program, "uTime");

      // Overlapping folds of the sheet add up: that is what makes the lines bright.
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.clearColor(0.006, 0.03, 0.13, 1);
    };

    const resize = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * scale));
      const h = Math.max(1, Math.round(canvas.clientHeight * scale));
      if (canvas.width === w && canvas.height === h) return;
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    };

    const draw = (seconds: number) => {
      if (!program) return;
      const long = Math.max(canvas.width, canvas.height);
      gl.uniform2f(uExtent, (canvas.width / long) * (WORLD_SIZE / 2), (canvas.height / long) * (WORLD_SIZE / 2));
      gl.uniform1f(uTime, seconds);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawElements(gl.TRIANGLES, COLUMNS * ROWS * 6, gl.UNSIGNED_SHORT, 0);
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = now - last;
      last = now;
      if (dt < 100) {
        spent += dt;
        frames++;
      }
      // Weak GPU: trade sharpness for smooth motion.
      if (frames === SAMPLE_FRAMES) {
        if (spent / frames > SLOW_FRAME_MS && scale > MIN_SCALE) {
          scale = Math.max(MIN_SCALE, scale * 0.8);
          resize();
        }
        spent = 0;
        frames = 0;
      }
      draw(now / 1000);
    };

    const start = () => {
      if (still || raf || !visible || !program) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { rootMargin: "300px 0px" },
    );
    const sizer = new ResizeObserver(() => {
      resize();
      draw(still ? STILL_FRAME : performance.now() / 1000);
    });
    const onLost = (e: Event) => {
      e.preventDefault();
      stop();
      program = null;
    };
    const onRestored = () => {
      init();
      resize();
      draw(still ? STILL_FRAME : performance.now() / 1000);
      start();
    };

    init();
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    observer.observe(canvas);
    sizer.observe(canvas);

    return () => {
      stop();
      observer.disconnect();
      sizer.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      if (program) gl.deleteProgram(program);
    };
  }, []);

  return <canvas ref={ref} className="contact-water" aria-hidden="true" />;
}
