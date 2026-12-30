import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export const TechBackdrop3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 520;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.1, 6.2);
    camera.lookAt(0, 0, 0);

    const coneGeo = new THREE.ConeGeometry(3.4, 3.6, 28, 12, true);
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0xff4d2d,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const cone = new THREE.Mesh(coneGeo, wireframeMat);
    cone.rotation.x = Math.PI;
    cone.position.y = -0.35;
    scene.add(cone);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", onResize);

    let rafId = 0;
    const renderFrame = () => {
      const isReduced = document.documentElement.getAttribute("data-motion") === "reduced";
      if (!isReduced) {
        cone.rotation.y += 0.0032;
      }
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderFrame);
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      coneGeo.dispose();
      wireframeMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="techstack-bg-canvas" aria-hidden="true" />;
};
