"use client";

import { useEffect, useRef } from "react";

/**
 * Fond azur vivant : une lumière très lente dans la couleur de la marque, dessinée avec Three.js.
 * Le bas de l'image reste à l'azur exact (#0096FF) pour se fondre dans la page.
 * `active` dit si le fond est visible : rien n'est calculé le reste du temps.
 * Sans WebGL, ou si le visiteur préfère moins de mouvement, l'aplat azur de la page suffit.
 */

const vertex = /* glsl */ `
  varying vec2 v;
  void main() { v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const fragment = /* glsl */ `
  precision highp float;
  uniform float t;
  uniform float ratio;
  varying vec2 v;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }

  void main() {
    // Sur un écran étroit, on prend plus de recul pour garder une lumière et une ombre dans l'image
    vec2 p = vec2(v.x * ratio, v.y) * max(1.0, 0.85 / ratio);
    vec2 bend = vec2(noise(p * 1.1 + t * 0.05), noise(p * 1.1 + 7.3 - t * 0.04));
    float shade = noise(p * 1.25 + bend * 1.7 + vec2(-t * 0.05, t * 0.03));
    float glow = noise(p * 0.9 - bend * 1.4 + vec2(t * 0.04, 3.1));

    vec3 azure = vec3(0.0, 0.588, 1.0);
    vec3 color = mix(azure, vec3(0.0, 0.40, 0.93), smoothstep(0.42, 0.86, shade) * 0.9);
    color = mix(color, vec3(0.10, 0.66, 1.0), smoothstep(0.58, 0.95, glow) * 0.45);
    color = mix(azure, color, smoothstep(0.02, 0.42, v.y));
    color += (hash(gl_FragCoord.xy + t) - 0.5) / 160.0;
    gl_FragColor = vec4(color, 1.0);
  }
`;

export default function AzureField({ active }: { active: () => boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const isActive = useRef(active);
  isActive.current = active;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let gone = false;
    let cleanup = () => {};

    import("three").then((THREE) => {
      if (gone) return;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ powerPreference: "low-power" });
      } catch {
        return;
      }
      // Image très douce : une demi-définition suffit largement
      renderer.setPixelRatio(0.5);
      renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
      el.appendChild(renderer.domElement);

      const uniforms = { t: { value: 12 }, ratio: { value: 1 } };
      const material = new THREE.ShaderMaterial({ uniforms, vertexShader: vertex, fragmentShader: fragment, depthTest: false });
      const plane = new THREE.PlaneGeometry(2, 2);
      const scene = new THREE.Scene();
      scene.add(new THREE.Mesh(plane, material));
      const camera = new THREE.Camera();

      const resize = () => {
        renderer.setSize(el.clientWidth, el.clientHeight, false);
        uniforms.ratio.value = el.clientWidth / Math.max(1, el.clientHeight);
        renderer.render(scene, camera);
      };
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      let raf = 0;
      let last = 0;
      const tick = (now: number) => {
        raf = requestAnimationFrame(tick);
        const step = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (!isActive.current()) return;
        uniforms.t.value += step;
        renderer.render(scene, camera);
      };
      raf = requestAnimationFrame(tick);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        plane.dispose();
        material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      gone = true;
      cleanup();
    };
  }, []);

  return <div ref={ref} aria-hidden className="absolute inset-0" />;
}
