"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Sphère « en renaissance » : une forme organique bleu azur qui respire.
 * Three.js chargé à la demande, désactivé si l'utilisateur préfère réduire les animations.
 */
export default function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false;
    let cleanup = () => {};

    import("three").then((THREE) => {
      if (disposed || !el) return;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
      } catch {
        // WebGL indisponible (navigateur ou appareil) : forme de repli en CSS
        setFallback(true);
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
      camera.position.set(0, 0, 6);

      const geo = new THREE.SphereGeometry(1.35, 128, 96);
      const base = (geo.attributes.position.array as Float32Array).slice();
      const mat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#0096FF"),
        roughness: 0.18,
        metalness: 0.05,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
        sheen: 1,
        sheenColor: new THREE.Color("#9fd6ff"),
      });
      const mesh = new THREE.Mesh(geo, mat);
      scene.add(mesh);

      scene.add(new THREE.AmbientLight(0xffffff, 0.9));
      const key = new THREE.DirectionalLight(0xffffff, 2.2);
      key.position.set(3, 4, 5);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0x7cc8ff, 2.4);
      rim.position.set(-4, -2, -3);
      scene.add(rim);
      const fill = new THREE.PointLight(0xffffff, 8, 20);
      fill.position.set(-2, 2, 4);
      scene.add(fill);

      const resize = () => {
        const w = el.clientWidth,
          h = el.clientHeight;
        renderer.setSize(w, h, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      const pointer = { x: 0, y: 0 };
      const onMove = (e: PointerEvent) => {
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      const pos = geo.attributes.position;
      const v = new THREE.Vector3();
      let raf = 0;
      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(el);
      const clock = new THREE.Clock();

      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible) return;
        const t = clock.getElapsedTime();
        for (let i = 0; i < pos.count; i++) {
          v.set(base[i * 3], base[i * 3 + 1], base[i * 3 + 2]);
          const n = v.clone().normalize();
          const d =
            0.16 * Math.sin(n.x * 2.4 + t * 0.9) * Math.cos(n.y * 2.1 + t * 0.7) +
            0.08 * Math.sin(n.z * 3.6 + t * 1.3) +
            0.05 * Math.sin((n.x + n.y) * 4.2 - t * 1.1);
          v.addScaledVector(n, d);
          pos.setXYZ(i, v.x, v.y, v.z);
        }
        pos.needsUpdate = true;
        geo.computeVertexNormals();
        mesh.rotation.y += (pointer.x * 0.5 + t * 0.12 - mesh.rotation.y) * 0.04;
        mesh.rotation.x += (pointer.y * 0.3 - mesh.rotation.x) * 0.04;
        mesh.position.y = Math.sin(t * 0.8) * 0.06;
        renderer.render(scene, camera);
      };
      tick();

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        geo.dispose();
        mat.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="absolute inset-0">
      {fallback && (
        <div className="absolute inset-[14%] animate-[rb-blob_9s_ease-in-out_infinite] bg-[radial-gradient(circle_at_34%_28%,#bfe3ff_0%,#4db4ff_22%,#0096FF_48%,#0060b8_100%)] shadow-[0_40px_80px_-30px_rgba(0,150,255,0.55)]" />
      )}
    </div>
  );
}
