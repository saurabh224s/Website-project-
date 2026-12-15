"use client";

import { useEffect, useRef } from "react";

const vertexShader = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fragmentShader = `
precision highp float;
varying vec2 vUv;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uTime;

float sdEllipse(vec2 p, vec2 r) {
  float k0 = length(p / r);
  float k1 = length(p / (r * r));
  return k0 * (k0 - 1.0) / max(k1, 0.0001);
}
float field(vec2 p) {
  float wobble = sin(uTime * 0.45 + p.x * 5.0) * 0.012
               + cos(uTime * 0.32 + p.y * 6.0) * 0.009;
  vec2 q = p - vec2(0.0, wobble) - (uPointer - 0.5) * vec2(uResolution.x / uResolution.y, 1.0) * 0.035;
  float d1 = sdEllipse(q, vec2(0.38, 0.20));
  float d2 = sdEllipse(p - vec2(-0.29, 0.08), vec2(0.17, 0.105));
  float d3 = sdEllipse(p - vec2(0.31, -0.07), vec2(0.14, 0.09));
  return min(d1, min(d2, d3));
}

void main() {
  vec2 uv = vUv;
  vec2 p = uv - 0.5;
  p.x *= uResolution.x / uResolution.y;
  vec2 mouse = (uPointer - 0.5);
  mouse.x *= uResolution.x / uResolution.y;

  float d = field(p);
  float edge = 1.0 - smoothstep(-0.018, 0.025, d);
  float rim = 1.0 - smoothstep(0.0, 0.045, abs(d));
  float inner = 1.0 - smoothstep(-0.15, 0.03, d);

  float epsilon = 0.0015;
  vec2 grad = normalize(vec2(field(p + vec2(epsilon, 0.0)) - field(p - vec2(epsilon, 0.0)), field(p + vec2(0.0, epsilon)) - field(p - vec2(0.0, epsilon))) + vec2(0.0001));
  vec2 lightDir = normalize(vec2(-0.42, 0.68));
  float spec = pow(max(dot(grad, lightDir), 0.0), 2.0);
  float glint = pow(max(0.0, 1.0 - length((p - vec2(-0.17, 0.105)) * vec2(2.1, 4.0))), 12.0);
  float shade = max(0.0, dot(grad, lightDir));
  vec3 tint = mix(vec3(0.77, 0.90, 0.99), vec3(0.97, 0.99, 1.0), shade);
  vec3 color = tint * (0.16 + inner * 0.22) + vec3(1.0) * (rim * 0.72 + spec * 0.32 + glint * 0.7);
  float alpha = edge * 0.26 + rim * 0.44 + glint * 0.38;
  gl_FragColor = vec4(color, alpha);
}
`;

export function GlassField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: false });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, vertexShader);
    const fs = compile(gl.FRAGMENT_SHADER, fragmentShader);
    if (!vs || !fs) return;
    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
    gl.useProgram(program);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const resolution = gl.getUniformLocation(program, "uResolution");
    const pointer = gl.getUniformLocation(program, "uPointer");
    const time = gl.getUniformLocation(program, "uTime");

    let width = 1;
    let height = 1;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let frame = 0;
    let start = performance.now();
    let visible = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.floor(rect.width * dpr));
      height = Math.max(1, Math.floor(rect.height * dpr));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    };
    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      pointerY = 1 - Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    canvas.addEventListener("pointermove", move, { passive: true });
    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    visibility.observe(canvas);
    resize();

    const draw = (now: number) => {
      if (visible) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(resolution, width, height);
        gl.uniform2f(pointer, pointerX, pointerY);
        gl.uniform1f(time, reduced ? 0 : (now - start) / 1000);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      if (!reduced) frame = requestAnimationFrame(draw);
    };
    draw(performance.now());

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
      canvas.removeEventListener("pointermove", move);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return <canvas ref={canvasRef} className="glass-field" aria-hidden="true" />;
}
