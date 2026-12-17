"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uMask;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uPointerActive;
uniform float uTime;
uniform float uScrollVelocity;
uniform vec2 uTrail[8];
uniform float uTrailLife[8];

vec3 backdrop(vec2 uv) {
  vec3 top = vec3(0.70, 0.85, 0.96);
  vec3 bottom = vec3(0.48, 0.70, 0.88);
  vec3 color = mix(bottom, top, smoothstep(0.0, 1.0, uv.y));
  float gridX = 1.0 - smoothstep(0.0, 0.012, abs(fract(uv.x * 18.0) - 0.5));
  float gridY = 1.0 - smoothstep(0.0, 0.012, abs(fract(uv.y * 12.0) - 0.5));
  color += vec3(0.16, 0.22, 0.27) * (gridX + gridY) * 0.035;
  float glow = exp(-length((uv - vec2(0.43, 0.68)) * vec2(1.2, 1.7)) * 5.0);
  color += vec3(0.45, 0.52, 0.56) * glow * 0.2;
  return color;
}

void main() {
  vec2 uv = vUv;
  vec2 px = 1.0 / max(uResolution, vec2(1.0));
  float a = texture2D(uMask, uv).a;
  float leftA = texture2D(uMask, uv - vec2(px.x, 0.0)).a;
  float rightA = texture2D(uMask, uv + vec2(px.x, 0.0)).a;
  float downA = texture2D(uMask, uv - vec2(0.0, px.y)).a;
  float upA = texture2D(uMask, uv + vec2(0.0, px.y)).a;
  vec2 gradient = vec2(rightA - leftA, upA - downA);
  vec2 normal2 = normalize(gradient + vec2(0.00001));
  float coverage = smoothstep(0.12, 0.78, a);
  float rim = (1.0 - smoothstep(0.0, 0.22, abs(a - 0.52))) * step(0.02, a);

  vec2 lightDirection = normalize(vec2(-0.55, 0.78));
  float edgeLight = pow(max(dot(normal2, lightDirection), 0.0), 2.2);
  float bevel = pow(max(0.0, 1.0 - abs(a - 0.5) * 2.0), 1.6);
  float broadSpec = exp(-length((uv - vec2(0.32, 0.77)) * vec2(1.4, 2.1)) * 18.0) * coverage;
  float softSpec = exp(-length((uv - vec2(0.68, 0.24)) * vec2(1.7, 2.2)) * 24.0) * coverage;

  vec2 refractOffset = normal2 * (0.007 + 0.014 * rim + 0.006 * uScrollVelocity);
  vec3 redSample = backdrop(uv + refractOffset * 1.24);
  vec3 greenSample = backdrop(uv + refractOffset);
  vec3 blueSample = backdrop(uv + refractOffset * 0.76);
  vec3 dispersed = vec3(redSample.r, greenSample.g, blueSample.b);

  float trailGlow = 0.0;
  for (int i = 0; i < 8; i++) {
    float d = length((uv - uTrail[i]) * vec2(uResolution.x / uResolution.y, 1.0));
    trailGlow += exp(-d * 72.0) * uTrailLife[i];
  }
  float pointerGlow = exp(-length((uv - uPointer) * vec2(uResolution.x / uResolution.y, 1.0)) * 30.0) * uPointerActive;
  float light = clamp(edgeLight * 0.28 + bevel * 0.26 + broadSpec * 0.72 + softSpec * 0.38 + trailGlow * 0.26 + pointerGlow * 0.16, 0.0, 1.0);

  vec3 glassTint = vec3(0.77, 0.90, 0.99);
  vec3 color = mix(dispersed, glassTint, 0.30 + rim * 0.18);
  color += vec3(0.78, 0.91, 1.0) * light;
  color += vec3(0.14, 0.38, 0.64) * (coverage * 0.12);
  float alpha = coverage * (0.68 + edgeLight * 0.18 + broadSpec * 0.18) + rim * 0.16 + (trailGlow + pointerGlow) * coverage * 0.12;
  alpha = clamp(alpha, 0.0, 0.96);
  gl_FragColor = vec4(color, alpha);
}
`;

type TrailPoint = { x: number; y: number; life: number };

export function GlassField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let disposed = false;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
        premultipliedAlpha: false,
      });
    } catch {
      return;
    }

    const stage = canvas.closest(".hello-stage");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(pixelRatio);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const maskCanvas = document.createElement("canvas");
    maskCanvas.width = 2048;
    maskCanvas.height = 768;
    const context = maskCanvas.getContext("2d");
    if (!context) {
      renderer.dispose();
      return;
    }
    context.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = 'italic 900 548px "TikTok Sans", Arial, sans-serif';
    context.fillStyle = "#fff";
    context.fillText("hello", 1024, 384, 1900);
    void document.fonts.load('italic 900 548px "TikTok Sans"').then(() => {
      if (disposed) return;
      context.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
      context.fillText("hello", 1024, 384, 1900);
      maskTexture.needsUpdate = true;
      if (reducedMotion) render(performance.now());
    }).catch(() => undefined);

    const maskTexture = new THREE.CanvasTexture(maskCanvas);
    maskTexture.minFilter = THREE.LinearFilter;
    maskTexture.magFilter = THREE.LinearFilter;
    maskTexture.generateMipmaps = false;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 1;

    const uniforms = {
      uMask: { value: maskTexture },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uPointerActive: { value: 0 },
      uTime: { value: 0 },
      uScrollVelocity: { value: 0 },
      uTrail: { value: Array.from({ length: 8 }, () => new THREE.Vector2(0.5, 0.5)) },
      uTrailLife: { value: new Float32Array(8) },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
    const geometry = new THREE.PlaneGeometry(2, 2);
    const plane = new THREE.Mesh(geometry, material);
    scene.add(plane);

    const rect = canvas.getBoundingClientRect();
    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const width = Math.max(1, bounds.width);
      const height = Math.max(1, bounds.height);
      renderer.setSize(width, height, false);
      uniforms.uResolution.value.set(width * pixelRatio, height * pixelRatio);
    };
    resize();

    const trails: TrailPoint[] = [];
    let pointerActive = false;
    let lastPointer = { x: 0.5, y: 0.5 };
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let lastTime = performance.now();
    let raf = 0;
    let visible = true;

    const onPointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      const inside = event.clientX >= bounds.left && event.clientX <= bounds.right && event.clientY >= bounds.top && event.clientY <= bounds.bottom;
      if (!inside) {
        pointerActive = false;
        uniforms.uPointerActive.value = 0;
        return;
      }
      const x = (event.clientX - bounds.left) / Math.max(1, bounds.width);
      const y = 1 - (event.clientY - bounds.top) / Math.max(1, bounds.height);
      uniforms.uPointer.value.set(x, y);
      uniforms.uPointerActive.value = 1;
      pointerActive = true;
      const distance = Math.hypot(x - lastPointer.x, y - lastPointer.y);
      if (distance > 0.006) {
        trails.unshift({ x, y, life: 1 });
        trails.length = Math.min(trails.length, 8);
        lastPointer = { x, y };
      }
      if (reducedMotion) render(performance.now());
    };

    const onScroll = () => {
      const now = performance.now();
      const elapsed = Math.max(1, now - lastTime) / 1000;
      const nextY = window.scrollY;
      scrollVelocity = Math.min(1, Math.abs(nextY - lastScrollY) / elapsed / 2600);
      lastScrollY = nextY;
      if (reducedMotion) render(now);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reducedMotion && !raf) raf = requestAnimationFrame(animate);
      if (!visible && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    visibilityObserver.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const render = (now: number) => {
      if (disposed || !visible) return;
      const delta = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      if (!reducedMotion) {
        uniforms.uTime.value = now / 1000;
        uniforms.uScrollVelocity.value = scrollVelocity;
        scrollVelocity *= 0.88;
        for (const point of trails) point.life = Math.max(0, point.life - delta * 0.72);
      }
      const points = uniforms.uTrail.value as THREE.Vector2[];
      const lives = uniforms.uTrailLife.value as Float32Array;
      for (let i = 0; i < 8; i++) {
        const point = trails[i];
        points[i].set(point?.x ?? 0.5, point?.y ?? 0.5);
        lives[i] = point?.life ?? 0;
      }
      if (!pointerActive) uniforms.uPointerActive.value = 0;
      renderer.render(scene, camera);
    };

    const animate = (now: number) => {
      raf = 0;
      render(now);
      if (!reducedMotion && visible && !disposed) raf = requestAnimationFrame(animate);
    };

    stage?.classList.add("webgl-ready");
    if (!reducedMotion) raf = requestAnimationFrame(animate);
    else render(performance.now());

    return () => {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      observer.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      stage?.classList.remove("webgl-ready");
      geometry.dispose();
      material.dispose();
      maskTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="glass-field" aria-hidden="true" />;
}
