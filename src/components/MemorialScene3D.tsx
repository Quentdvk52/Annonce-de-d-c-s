"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

function createPetalGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.28, 0.22, 0.34, 0.72, 0, 1.05);
  shape.bezierCurveTo(-0.34, 0.72, -0.28, 0.22, 0, 0);

  const geometry = new THREE.ShapeGeometry(shape, 10);
  const pos = geometry.attributes.position;

  // Give each petal a delicate natural 3D cup curvature
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const curveZ = Math.sin(y * Math.PI * 0.85) * 0.14 - Math.abs(x) * 0.22;
    pos.setZ(i, curveZ);
  }
  geometry.computeVertexNormals();
  return geometry;
}

function createGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(235, 206, 138, 1)");
    grad.addColorStop(0.35, "rgba(201, 167, 92, 0.65)");
    grad.addColorStop(1, "rgba(201, 167, 92, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  return new THREE.CanvasTexture(canvas);
}

interface PetalData {
  mesh: THREE.Mesh;
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  rotSpeedX: number;
  rotSpeedY: number;
  rotSpeedZ: number;
  baseX: number;
  phase: number;
}

export function MemorialScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      60
    );
    camera.position.set(0, 0, 14);

    // Soft ceremonial lighting
    const ambientLight = new THREE.AmbientLight(0xfff9f0, 1.45);
    scene.add(ambientLight);

    const warmKeyLight = new THREE.DirectionalLight(0xffe7b8, 1.2);
    warmKeyLight.position.set(6, 10, 8);
    scene.add(warmKeyLight);

    const celestialRimLight = new THREE.DirectionalLight(0x9ec0e0, 0.65);
    celestialRimLight.position.set(-7, -4, 6);
    scene.add(celestialRimLight);

    // 3D floating white lily petals
    const petalGeometry = createPetalGeometry();
    const petalMaterialWhite = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.45,
      metalness: 0.04,
      transparent: true,
      opacity: 0.52,
      side: THREE.DoubleSide,
    });
    const petalMaterialChampagne = new THREE.MeshStandardMaterial({
      color: 0xf6ebd4,
      roughness: 0.42,
      metalness: 0.12,
      transparent: true,
      opacity: 0.44,
      side: THREE.DoubleSide,
    });

    const petalCount = isMobile ? 14 : 24;
    const petals: PetalData[] = [];

    for (let i = 0; i < petalCount; i++) {
      const mat = i % 3 === 0 ? petalMaterialChampagne : petalMaterialWhite;
      const mesh = new THREE.Mesh(petalGeometry, mat);
      const scale = 0.24 + Math.random() * 0.28;
      mesh.scale.set(scale, scale, scale);

      const baseX = (Math.random() - 0.5) * 18;
      const startY = (Math.random() - 0.5) * 16;
      const startZ = (Math.random() - 0.5) * 8 - 2;

      mesh.position.set(baseX, startY, startZ);
      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );

      scene.add(mesh);
      petals.push({
        mesh,
        speedY: 0.0045 + Math.random() * 0.006,
        swayAmp: 0.45 + Math.random() * 0.8,
        swayFreq: 0.25 + Math.random() * 0.35,
        rotSpeedX: (Math.random() - 0.5) * 0.006,
        rotSpeedY: (Math.random() - 0.5) * 0.008,
        rotSpeedZ: (Math.random() - 0.5) * 0.005,
        baseX,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Subtle rising champagne-gold luminous motes
    const moteCount = isMobile ? 36 : 68;
    const motePositions = new Float32Array(moteCount * 3);
    const moteSpeeds = new Float32Array(moteCount);

    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (Math.random() - 0.5) * 20;
      motePositions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      motePositions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
      moteSpeeds[i] = 0.002 + Math.random() * 0.004;
    }

    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));

    const glowTexture = createGlowTexture();
    const moteMat = new THREE.PointsMaterial({
      size: isMobile ? 0.22 : 0.28,
      map: glowTexture,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    let scrollY = window.scrollY;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 0.6;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.4;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    if (!isMobile) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
    }
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Gentle camera parallax tied to scroll & mouse
      const scrollOffset = -Math.min(scrollY * 0.0014, 2.2);
      camera.position.x += (targetMouseX - camera.position.x) * 0.03;
      camera.position.y += (-targetMouseY + scrollOffset - camera.position.y) * 0.03;
      camera.lookAt(0, scrollOffset * 0.5, 0);

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.mesh.position.y -= p.speedY;
        p.mesh.position.x =
          p.baseX + Math.sin(elapsed * p.swayFreq + p.phase) * p.swayAmp;

        p.mesh.rotation.x += p.rotSpeedX;
        p.mesh.rotation.y += p.rotSpeedY;
        p.mesh.rotation.z += p.rotSpeedZ;

        if (p.mesh.position.y < -9) {
          p.mesh.position.y = 9;
          p.baseX = (Math.random() - 0.5) * 18;
        }
      }

      const posAttr = moteGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < moteCount; i++) {
        let y = posAttr.getY(i) + moteSpeeds[i];
        if (y > 8.5) y = -8.5;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;
      motes.rotation.y = elapsed * 0.015;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      petalGeometry.dispose();
      petalMaterialWhite.dispose();
      petalMaterialChampagne.dispose();
      moteGeo.dispose();
      moteMat.dispose();
      glowTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
