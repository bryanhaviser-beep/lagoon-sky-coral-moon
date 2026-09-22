import { useMemo } from "react";
import * as THREE from "three";

function woodCanvas(dark: boolean) {
  const w = 1024;
  const c = document.createElement("canvas");
  c.width = c.height = w;
  const ctx = c.getContext("2d")!;
  const base = dark ? "#3b2414" : "#c9ae7e";
  const a = dark ? "#2a180c" : "#b3925e";
  const b = dark ? "#5a3820" : "#e0c89a";
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, w);
  for (let i = 0; i < 90; i++) {
    ctx.strokeStyle = i % 2 ? a : b;
    ctx.globalAlpha = 0.12 + Math.random() * 0.22;
    ctx.lineWidth = 0.8 + Math.random() * 2.8;
    const x = (i / 90) * w;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    for (let y = 0; y <= w; y += 12) {
      ctx.lineTo(x + Math.sin(y * 0.035 + i * 0.4) * 7, y);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.repeat.set(2, 2);
  return tex;
}

function marbleCanvas() {
  const w = 1024;
  const c = document.createElement("canvas");
  c.width = c.height = w;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#1a1a1c";
  ctx.fillRect(0, 0, w, w);
  for (let i = 0; i < 40; i++) {
    ctx.strokeStyle = `rgba(80,80,86,${0.08 + Math.random() * 0.18})`;
    ctx.lineWidth = 0.6 + Math.random() * 2;
    ctx.beginPath();
    let x = Math.random() * w;
    let y = 0;
    ctx.moveTo(x, y);
    while (y < w) {
      x += Math.sin(y * 0.02 + i) * 8;
      y += 10;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  for (let i = 0; i < 18; i++) {
    ctx.strokeStyle = `rgba(200,200,205,${0.04 + Math.random() * 0.08})`;
    ctx.lineWidth = 0.4;
    ctx.beginPath();
    ctx.moveTo(Math.random() * w, 0);
    ctx.bezierCurveTo(
      Math.random() * w,
      w * 0.3,
      Math.random() * w,
      w * 0.7,
      Math.random() * w,
      w,
    );
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function useStudioMaterials() {
  return useMemo(() => {
    const walnutMap = woodCanvas(true);
    const mapleMap = woodCanvas(false);
    const marbleMap = marbleCanvas();

    const walnut = new THREE.MeshStandardMaterial({
      map: walnutMap,
      color: "#6b4424",
      roughness: 0.42,
      metalness: 0.02,
    });
    const maple = new THREE.MeshStandardMaterial({
      map: mapleMap,
      color: "#e8d3a8",
      roughness: 0.48,
      metalness: 0.02,
    });
    const marble = new THREE.MeshPhysicalMaterial({
      map: marbleMap,
      color: "#2a2a2e",
      roughness: 0.22,
      metalness: 0.08,
      clearcoat: 0.55,
      clearcoatRoughness: 0.2,
    });
    const copper = new THREE.MeshStandardMaterial({
      color: "#b87333",
      roughness: 0.28,
      metalness: 1,
    });
    const alum = new THREE.MeshStandardMaterial({
      color: "#c5c8cc",
      roughness: 0.24,
      metalness: 0.9,
    });
    const ss = new THREE.MeshStandardMaterial({
      color: "#9aa0a6",
      roughness: 0.32,
      metalness: 1,
    });
    const felt = new THREE.MeshStandardMaterial({
      color: "#1a1614",
      roughness: 0.92,
      metalness: 0,
    });
    const foam = new THREE.MeshStandardMaterial({
      color: "#2a2824",
      roughness: 0.86,
      metalness: 0,
    });
    const black = new THREE.MeshStandardMaterial({
      color: "#111111",
      roughness: 0.55,
      metalness: 0.2,
    });
    const coil = new THREE.MeshStandardMaterial({
      color: "#c4a574",
      roughness: 0.35,
      metalness: 0.85,
    });

    return { walnut, maple, marble, copper, alum, ss, felt, foam, black, coil };
  }, []);
}

export type StudioMats = ReturnType<typeof useStudioMaterials>;
