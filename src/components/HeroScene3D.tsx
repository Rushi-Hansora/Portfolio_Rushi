import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface HeroScene3DProps {
  stageProgressRef: React.MutableRefObject<number>;
}

export const HeroScene3D: React.FC<HeroScene3DProps> = ({ stageProgressRef }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.65, 5.2);

    // Studio & rim lighting tuned for Carbon & Signal Red (#ff4d2d / #ffb8a6)
    const ambientLight = new THREE.AmbientLight(0xe8e4dc, 0.72);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(2.5, 4.2, 4.5);
    scene.add(keyLight);

    const rimLightLeft = new THREE.PointLight(0xe84122, 8, 12);
    rimLightLeft.position.set(-2.4, 1.9, -2.0);
    scene.add(rimLightLeft);

    const rimLightRight = new THREE.PointLight(0xff4d2d, 6, 12);
    rimLightRight.position.set(2.2, 1.7, -1.8);
    scene.add(rimLightRight);

    const screenLight = new THREE.PointLight(0xffb8a6, 0, 5.5);
    screenLight.position.set(0, 0.2, 0.9);
    scene.add(screenLight);

    // Root stage group moved across Hero -> About -> What I Do
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // Materials
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xedebe6,
      roughness: 0.42,
      metalness: 0.05,
    });
    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      roughness: 0.65,
      metalness: 0.12,
    });
    const torsoMat = new THREE.MeshStandardMaterial({
      color: 0xd4d2cd,
      roughness: 0.55,
      metalness: 0.04,
    });
    const eyeWhiteMat = new THREE.MeshStandardMaterial({
      color: 0xf8f7f4,
      roughness: 0.2,
    });
    const irisMat = new THREE.MeshStandardMaterial({
      color: 0x992612,
      emissive: 0xc93218,
      emissiveIntensity: 0.45,
      roughness: 0.2,
    });
    const deskMat = new THREE.MeshStandardMaterial({
      color: 0x1c1c1f,
      roughness: 0.4,
      metalness: 0.35,
    });
    const screenFrameMat = new THREE.MeshStandardMaterial({
      color: 0x121214,
      roughness: 0.3,
      metalness: 0.5,
    });
    const screenGlowMat = new THREE.MeshStandardMaterial({
      color: 0x2a1815,
      emissive: 0xffb8a6,
      emissiveIntensity: 0.08,
      roughness: 0.15,
    });

    // Character Rig
    const characterGroup = new THREE.Group();
    stageGroup.add(characterGroup);

    // Torso / Shoulders
    const spineGroup = new THREE.Group();
    spineGroup.position.set(0, -0.45, 0);
    characterGroup.add(spineGroup);

    const chestGeo = new THREE.CapsuleGeometry(0.62, 0.55, 16, 28);
    const chest = new THREE.Mesh(chestGeo, torsoMat);
    chest.scale.set(1.22, 1.0, 0.72);
    chest.position.set(0, 0.05, 0);
    spineGroup.add(chest);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.36, 20), skinMat);
    neck.position.set(0, 0.68, 0);
    spineGroup.add(neck);

    // Head Group (rotates with cursor)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.15, 0.04);
    spineGroup.add(headGroup);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 32), skinMat);
    head.scale.set(0.95, 1.06, 0.94);
    headGroup.add(head);

    // Hair Cap + Front Wave
    const hairCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.515, 28, 24, 0, Math.PI * 2, 0, Math.PI * 0.56),
      hairMat
    );
    hairCap.rotation.x = -0.22;
    hairCap.position.set(0, 0.05, -0.02);
    headGroup.add(hairCap);

    const hairFront = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.14, 0.26), hairMat);
    hairFront.position.set(0, 0.39, 0.28);
    hairFront.rotation.x = 0.2;
    headGroup.add(hairFront);

    // Ears
    const earGeo = new THREE.SphereGeometry(0.11, 16, 16);
    const leftEar = new THREE.Mesh(earGeo, skinMat);
    leftEar.scale.set(0.65, 1.05, 0.75);
    leftEar.position.set(-0.49, 0, 0);
    const rightEar = leftEar.clone();
    rightEar.position.x = 0.49;
    headGroup.add(leftEar, rightEar);

    // Eyes + Brows
    const createEye = (x: number) => {
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(x, 0.04, 0.44);

      const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.082, 16, 16), eyeWhiteMat);
      sclera.scale.set(1.0, 0.88, 0.55);
      eyeGroup.add(sclera);

      const iris = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 16), irisMat);
      iris.position.z = 0.032;
      iris.scale.z = 0.5;
      eyeGroup.add(iris);

      return eyeGroup;
    };

    const leftEye = createEye(-0.17);
    const rightEye = createEye(0.17);
    headGroup.add(leftEye, rightEye);

    const browGeo = new THREE.BoxGeometry(0.17, 0.035, 0.05);
    const leftBrow = new THREE.Mesh(browGeo, hairMat);
    leftBrow.position.set(-0.17, 0.17, 0.45);
    leftBrow.rotation.z = 0.06;
    const rightBrow = new THREE.Mesh(browGeo, hairMat);
    rightBrow.position.set(0.17, 0.17, 0.45);
    rightBrow.rotation.z = -0.06;
    headGroup.add(leftBrow, rightBrow);

    // Subtle nose & smile
    const nose = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.09, 8, 12), skinMat);
    nose.position.set(0, -0.04, 0.48);
    nose.rotation.x = 0.25;
    headGroup.add(nose);

    const smile = new THREE.Mesh(
      new THREE.TorusGeometry(0.11, 0.014, 10, 20, Math.PI * 0.72),
      hairMat
    );
    smile.position.set(0, -0.17, 0.44);
    smile.rotation.z = Math.PI + Math.PI * 0.14;
    headGroup.add(smile);

    // Desk & Glowing Monitor (fades/slides in during What I Do)
    const deskGroup = new THREE.Group();
    deskGroup.position.set(0, -1.05, 1.05);
    stageGroup.add(deskGroup);

    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.08, 0.95), deskMat);
    deskGroup.add(deskTop);

    const monitorGroup = new THREE.Group();
    monitorGroup.position.set(0, 0.56, 0.18);
    deskGroup.add(monitorGroup);

    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.48, 14), screenFrameMat);
    stand.position.set(0, -0.32, -0.05);
    monitorGroup.add(stand);

    const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.82, 0.06), screenFrameMat);
    monitorGroup.add(bezel);

    const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.28, 0.72), screenGlowMat);
    screenPlane.position.z = -0.035;
    screenPlane.rotation.y = Math.PI;
    monitorGroup.add(screenPlane);

    const backScreenLogo = new THREE.Mesh(
      new THREE.RingGeometry(0.08, 0.12, 24),
      new THREE.MeshBasicMaterial({ color: 0xff4d2d, side: THREE.DoubleSide })
    );
    backScreenLogo.position.z = 0.036;
    monitorGroup.add(backScreenLogo);

    // Subtle floating orbital DevOps/Cloud wireframe ring + glowing nodes
    const orbitGroup = new THREE.Group();
    orbitGroup.rotation.x = 1.22;
    orbitGroup.rotation.y = 0.22;
    orbitGroup.position.set(0, 0.48, -0.35);
    stageGroup.add(orbitGroup);

    const orbitRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.55, 0.01, 12, 84),
      new THREE.MeshBasicMaterial({ color: 0xff4d2d, transparent: true, opacity: 0.36 })
    );
    orbitGroup.add(orbitRing);

    const nodeMat = new THREE.MeshBasicMaterial({ color: 0xff7a59 });
    [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].forEach((angle) => {
      const node = new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 12), nodeMat);
      node.position.set(Math.cos(angle) * 1.55, Math.sin(angle) * 1.55, 0);
      orbitGroup.add(node);
    });

    // Interaction state
    const targetMouse = { x: 0, y: 0 };
    const smoothMouse = { x: 0, y: 0 };
    let hovered = false;
    let blinkTimer = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
      hovered = Math.abs(targetMouse.x) < 0.35 && Math.abs(targetMouse.y) < 0.45;
    };

    window.addEventListener("pointermove", onPointerMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.07;
      smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.07;

      const p = stageProgressRef.current; // 0 (Hero) -> 0.5 (About) -> 1.0 (What I Do)

      // Smooth scroll choreography across Hero -> About -> What I Do
      const aboutPhase = THREE.MathUtils.clamp(p * 2, 0, 1);
      const workPhase = THREE.MathUtils.clamp((p - 0.5) * 2, 0, 1);

      const targetX = THREE.MathUtils.lerp(0, -1.35, aboutPhase) + THREE.MathUtils.lerp(0, 1.0, workPhase);
      const targetRotY = THREE.MathUtils.lerp(0, 0.58, aboutPhase) + THREE.MathUtils.lerp(0, -0.78, workPhase);
      const targetCamZ = THREE.MathUtils.lerp(5.2, 5.6, workPhase);
      const targetCamY = THREE.MathUtils.lerp(0.65, 0.48, workPhase);

      stageGroup.position.x += (targetX - stageGroup.position.x) * 0.08;
      stageGroup.rotation.y += (targetRotY - stageGroup.rotation.y) * 0.08;
      camera.position.z += (targetCamZ - camera.position.z) * 0.08;
      camera.position.y += (targetCamY - camera.position.y) * 0.08;

      // Desk visibility & monitor screen glow activate in What I Do
      deskGroup.position.y = THREE.MathUtils.lerp(-1.55, -0.68, workPhase);
      const screenFlicker = workPhase > 0.2 ? 0.85 + Math.sin(elapsed * 22) * 0.08 + Math.sin(elapsed * 7) * 0.07 : 0;
      screenLight.intensity = workPhase * 7.5 * screenFlicker;
      screenGlowMat.emissiveIntensity = 0.08 + workPhase * 1.35 * screenFlicker;

      // Character forward bend at desk + mouse tracking + alive idle motion
      const isReduced = document.documentElement.getAttribute("data-motion") === "reduced";
      spineGroup.rotation.x = THREE.MathUtils.lerp(0, 0.16, workPhase);
      if (!isReduced) {
        characterGroup.position.y = Math.sin(elapsed * 1.4) * 0.035;
        headGroup.rotation.y = smoothMouse.x * 0.34 + Math.sin(elapsed * 0.75) * 0.065;
        headGroup.rotation.x = -smoothMouse.y * 0.22 + workPhase * 0.08 + Math.cos(elapsed * 1.1) * 0.025;
        orbitGroup.rotation.z = elapsed * 0.42;
        orbitGroup.rotation.y = 0.22 + Math.sin(elapsed * 0.55) * 0.12;
      }

      // Eyebrow raise on center hover
      const browY = hovered ? 0.205 : 0.17;
      leftBrow.position.y += (browY - leftBrow.position.y) * 0.14;
      rightBrow.position.y += (browY - rightBrow.position.y) * 0.14;

      // Natural blinking every ~3.4 seconds
      blinkTimer += dt;
      const blinkCycle = blinkTimer % 3.4;
      const isBlinking = blinkCycle > 3.22;
      const eyeScaleY = isBlinking ? 0.12 : 1.0;
      leftEye.scale.y += (eyeScaleY - leftEye.scale.y) * 0.45;
      rightEye.scale.y += (eyeScaleY - rightEye.scale.y) * 0.45;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [stageProgressRef]);

  if (webglError) {
    return (
      <div
        className="character-model-wrap"
        aria-hidden="true"
      >
        <div className="character-rim" />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="character-model-wrap" aria-hidden="true">
      <div className="character-rim" />
    </div>
  );
};
