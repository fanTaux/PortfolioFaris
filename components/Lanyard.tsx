'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, extend, useFrame, ThreeEvent } from '@react-three/fiber';
import { Environment, Lightformer, RoundedBox } from '@react-three/drei';
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RapierRigidBody,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
} from '@react-three/rapier';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';

extend({ MeshLineGeometry, MeshLineMaterial });

export interface LanyardProps {
  /** Full name displayed on the front of the ID card */
  name?: string;
  /** Role or subtitle displayed under the name */
  role?: string;
  /** Institution or affiliation badge */
  affiliation?: string;
  /** Availability status label */
  status?: string;
  /**
   * Optional URL to a real profile photo.
   * When omitted, a procedural avatar silhouette placeholder is rendered.
   */
  photoUrl?: string;
  /** Optional camera FOV */
  fov?: number;
  /** Optional className for the outer wrapper */
  className?: string;
}

/**
 * Helper: Draws a rounded rectangle path on a 2D canvas context.
 */
function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * Helper: Wraps text onto multiple lines within maxWidth.
 */
function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(' ');
  let line = '';
  let currentY = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[i] + ' ';
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line.trim()) {
    ctx.fillText(line.trim(), x, currentY);
  }
}

/**
 * Generates ultra-high-resolution (2048x3072) Front ID Card texture using HTML5 Canvas.
 */
function createFrontCardTexture(
  name: string,
  role: string,
  affiliation: string,
  status: string,
  photoImg?: HTMLImageElement | null
): THREE.CanvasTexture {
  const width = 1024;
  const height = 1536;
  const scale = 2;
  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(scale, scale);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // 1. Dark modern base (#0f172a) with subtle radial gradient
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, width, height);

  const bgGrad = ctx.createRadialGradient(
    width * 0.5,
    height * 0.25,
    60,
    width * 0.5,
    height * 0.45,
    920
  );
  bgGrad.addColorStop(0, 'rgba(14, 72, 139, 0.48)');
  bgGrad.addColorStop(0.55, 'rgba(15, 23, 42, 0.2)');
  bgGrad.addColorStop(1, 'rgba(5, 48, 103, 0.35)');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. Fine architectural grid
  ctx.strokeStyle = 'rgba(235, 245, 248, 0.045)';
  ctx.lineWidth = 2;
  const gridSize = 64;
  for (let x = 0; x <= width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y <= height; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Top punch-hole visual accent & header bar
  ctx.fillStyle = '#FFCF33';
  drawRoundedRect(ctx, width / 2 - 72, 48, 144, 14, 7);
  ctx.fill();

  ctx.fillStyle = 'rgba(235, 245, 248, 0.55)';
  ctx.font = '600 24px "Courier New", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('ID // 2026-RES', 76, 128);

  // Status badge ("AVAILABLE" with green indicator dot)
  const badgeW = 248;
  const badgeH = 54;
  const badgeX = width - 76 - badgeW;
  const badgeY = 92;
  ctx.fillStyle = 'rgba(34, 197, 94, 0.14)';
  drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 27);
  ctx.fill();
  ctx.strokeStyle = 'rgba(34, 197, 94, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Green dot
  ctx.fillStyle = '#22c55e';
  ctx.beginPath();
  ctx.arc(badgeX + 34, badgeY + badgeH / 2, 10, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#dcfce7';
  ctx.font = '700 24px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(status.toUpperCase(), badgeX + 60, badgeY + 35);

  // 3. Profile Photo Frame (Upper-Center)
  const photoSize = 460;
  const photoX = (width - photoSize) / 2;
  const photoY = 215;
  const photoRadius = 42;

  // Outer glowing border
  ctx.save();
  ctx.shadowColor = 'rgba(255, 207, 51, 0.32)';
  ctx.shadowBlur = 32;
  ctx.fillStyle = '#1e293b';
  drawRoundedRect(ctx, photoX, photoY, photoSize, photoSize, photoRadius);
  ctx.fill();
  ctx.restore();

  // Clip inside rounded frame for photo or avatar silhouette
  ctx.save();
  drawRoundedRect(ctx, photoX, photoY, photoSize, photoSize, photoRadius);
  ctx.clip();

  if (photoImg) {
    // Render provided photoUrl with cover-fit cropping
    const imgRatio = photoImg.width / photoImg.height;
    let drawW = photoSize;
    let drawH = photoSize;
    let offsetX = photoX;
    let offsetY = photoY;
    if (imgRatio > 1) {
      drawW = photoSize * imgRatio;
      offsetX = photoX - (drawW - photoSize) / 2;
    } else {
      drawH = photoSize / imgRatio;
      offsetY = photoY - (drawH - photoSize) / 2;
    }
    ctx.drawImage(photoImg, offsetX, offsetY, drawW, drawH);
  } else {
    // =========================================================================
    // PLACEHOLDER FOTO PROFIL:
    // Ganti bagian ini (atau kirim prop `photoUrl="/assets/foto.jpg"` ke <Lanyard />)
    // jika nanti ingin menampilkan foto profil asli.
    // =========================================================================
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(photoX, photoY, photoSize, photoSize);

    // Subtle inner gradient
    const avatarBg = ctx.createLinearGradient(photoX, photoY, photoX, photoY + photoSize);
    avatarBg.addColorStop(0, '#26354d');
    avatarBg.addColorStop(1, '#151f30');
    ctx.fillStyle = avatarBg;
    ctx.fillRect(photoX, photoY, photoSize, photoSize);

    // Minimalist avatar silhouette (head + shoulders)
    const cx = photoX + photoSize / 2;
    const cy = photoY + photoSize / 2;
    ctx.fillStyle = 'rgba(235, 245, 248, 0.22)';
    ctx.beginPath();
    ctx.arc(cx, cy - 48, 72, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy + 165, 145, Math.PI * 1.08, Math.PI * 1.92);
    ctx.fill();
  }
  ctx.restore();

  // Crisp glowing frame stroke
  const borderGrad = ctx.createLinearGradient(photoX, photoY, photoX + photoSize, photoY + photoSize);
  borderGrad.addColorStop(0, 'rgba(255, 207, 51, 0.85)');
  borderGrad.addColorStop(0.5, 'rgba(235, 245, 248, 0.35)');
  borderGrad.addColorStop(1, 'rgba(56, 189, 248, 0.75)');
  ctx.strokeStyle = borderGrad;
  ctx.lineWidth = 4;
  drawRoundedRect(ctx, photoX, photoY, photoSize, photoSize, photoRadius);
  ctx.stroke();

  // 4. Typography: Name, Role, Affiliation
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 72px system-ui, -apple-system, sans-serif';
  ctx.fillText(name, width / 2, 790);

  // Accent divider
  ctx.fillStyle = '#FFCF33';
  drawRoundedRect(ctx, width / 2 - 48, 828, 96, 6, 3);
  ctx.fill();

  // Role
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '500 36px system-ui, -apple-system, sans-serif';
  drawWrappedText(ctx, role, width / 2, 900, width - 160, 48);

  // Affiliation pill
  const affW = 360;
  const affH = 68;
  const affX = (width - affW) / 2;
  const affY = 1045;
  ctx.fillStyle = 'rgba(14, 72, 139, 0.55)';
  drawRoundedRect(ctx, affX, affY, affW, affH, 16);
  ctx.fill();
  ctx.strokeStyle = 'rgba(235, 245, 248, 0.2)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#FFCF33';
  ctx.font = '700 30px "Courier New", monospace';
  ctx.fillText(affiliation, width / 2, affY + 44);

  // 5. Bottom metadata & micro-circuit lines
  ctx.strokeStyle = 'rgba(235, 245, 248, 0.12)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(76, 1230);
  ctx.lineTo(width - 76, 1230);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(235, 245, 248, 0.55)';
  ctx.font = '500 22px "Courier New", monospace';
  ctx.fillText('LAB // ROBOTICS & EMBEDDED', 76, 1290);
  ctx.fillText('LOC // MALANG, ID', 76, 1332);

  // Small decorative barcode on front bottom right
  const barStartX = width - 290;
  const barY = 1265;
  ctx.fillStyle = 'rgba(235, 245, 248, 0.45)';
  const widths = [6, 3, 9, 4, 3, 8, 5, 3, 7, 4, 10, 3, 6, 4, 8, 3, 5, 9];
  let bx = barStartX;
  for (let i = 0; i < widths.length; i++) {
    ctx.fillRect(bx, barY, widths[i], 76);
    bx += widths[i] + (i % 2 === 0 ? 5 : 4);
  }

  // Bottom color strip
  ctx.fillStyle = '#0E488B';
  ctx.fillRect(0, height - 24, width * 0.72, 24);
  ctx.fillStyle = '#FFCF33';
  ctx.fillRect(width * 0.72, height - 24, width * 0.28, 24);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 16;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates ultra-high-resolution (2048x3072) Back ID Card texture with procedural QR & barcode.
 */
function createBackCardTexture(name: string, affiliation: string): THREE.CanvasTexture {
  const width = 1024;
  const height = 1536;
  const scale = 2;
  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(scale, scale);

  // Base dark background
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, width, height);

  // Minimalist diagonal geometric lines
  ctx.strokeStyle = 'rgba(14, 72, 139, 0.35)';
  ctx.lineWidth = 3;
  for (let i = -height; i < width + height; i += 72) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + height * 0.65, height);
    ctx.stroke();
  }

  // Magnetic stripe across upper area
  ctx.fillStyle = '#070b14';
  ctx.fillRect(0, 140, width, 130);
  ctx.fillStyle = 'rgba(255, 207, 51, 0.35)';
  ctx.fillRect(0, 270, width, 4);

  // Header text
  ctx.fillStyle = '#FFCF33';
  ctx.font = '700 32px "Courier New", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('ACCESS PASS // 2026', width / 2, 390);

  ctx.fillStyle = 'rgba(235, 245, 248, 0.65)';
  ctx.font = '500 24px system-ui, -apple-system, sans-serif';
  ctx.fillText(`${name.toUpperCase()} • ${affiliation}`, width / 2, 440);

  // Procedural QR Code box
  const qrBoxSize = 420;
  const qrX = (width - qrBoxSize) / 2;
  const qrY = 520;

  ctx.fillStyle = '#EEFAFF';
  drawRoundedRect(ctx, qrX, qrY, qrBoxSize, qrBoxSize, 28);
  ctx.fill();

  const modules = 21;
  const pad = 36;
  const cell = (qrBoxSize - pad * 2) / modules;

  const drawFinder = (gx: number, gy: number) => {
    ctx.fillStyle = '#053067';
    ctx.fillRect(qrX + pad + gx * cell, qrY + pad + gy * cell, cell * 7, cell * 7);
    ctx.fillStyle = '#EEFAFF';
    ctx.fillRect(qrX + pad + (gx + 1) * cell, qrY + pad + (gy + 1) * cell, cell * 5, cell * 5);
    ctx.fillStyle = '#053067';
    ctx.fillRect(qrX + pad + (gx + 2) * cell, qrY + pad + (gy + 2) * cell, cell * 3, cell * 3);
  };

  drawFinder(0, 0);
  drawFinder(modules - 7, 0);
  drawFinder(0, modules - 7);

  // Deterministic pseudo-random QR data modules
  ctx.fillStyle = '#053067';
  let seed = 202604;
  for (let r = 0; r < modules; r++) {
    for (let c = 0; c < modules; c++) {
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= modules - 8;
      const inBottomLeft = r >= modules - 8 && c < 8;
      if (inTopLeft || inTopRight || inBottomLeft) continue;

      seed = (seed * 1664525 + 1013904223) % 4294967296;
      if (seed % 11 < 5) {
        ctx.fillRect(
          qrX + pad + c * cell,
          qrY + pad + r * cell,
          Math.ceil(cell),
          Math.ceil(cell)
        );
      }
    }
  }

  // Large procedural barcode below QR
  const bcX = 180;
  const bcY = 1040;
  const bcW = width - 360;
  const bcH = 150;
  ctx.fillStyle = 'rgba(235, 245, 248, 0.9)';
  let curX = bcX;
  let bSeed = 918273;
  while (curX < bcX + bcW) {
    bSeed = (bSeed * 1103515245 + 12345) % 2147483648;
    const barW = 4 + (bSeed % 12);
    const gap = 4 + ((bSeed >> 3) % 8);
    if (curX + barW > bcX + bcW) break;
    ctx.fillRect(curX, bcY, barW, bcH);
    curX += barW + gap;
  }

  ctx.fillStyle = 'rgba(235, 245, 248, 0.55)';
  ctx.font = '500 22px "Courier New", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('SN-UB-FILKOM-082026-FA', width / 2, 1240);

  ctx.fillStyle = 'rgba(235, 245, 248, 0.4)';
  ctx.font = '400 20px system-ui, -apple-system, sans-serif';
  ctx.fillText('If found, please return to RES Lab FILKOM UB.', width / 2, 1370);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 16;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates repeating matte-black lanyard strap texture (2048x256) with white text.
 */
function createLanyardStrapTexture(): THREE.CanvasTexture {
  const width = 1024;
  const height = 128;
  const scale = 2;
  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(scale, scale);

  // Matte black (#18181b)
  ctx.fillStyle = '#18181b';
  ctx.fillRect(0, 0, width, height);

  // Subtle fabric weave lines
  ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
  for (let x = 0; x < width; x += 8) {
    ctx.fillRect(x, 0, 2, height);
  }

  // Thin edge stitching
  ctx.fillStyle = 'rgba(255, 207, 51, 0.45)';
  ctx.fillRect(0, 8, width, 3);
  ctx.fillRect(0, height - 11, width, 3);

  // Repeating white text
  ctx.fillStyle = '#f4f4f5';
  ctx.font = '700 40px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('PORTFOLIO • 2026 • PORTFOLIO • 2026 •', width / 2, height / 2 + 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 1);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

interface BandProps {
  name: string;
  role: string;
  affiliation: string;
  status: string;
  photoUrl?: string;
}

function Band({ name, role, affiliation, status, photoUrl }: BandProps) {
  const band = useRef<THREE.Mesh>(null!);
  const fixed = useRef<RapierRigidBody>(null!);
  const j1 = useRef<RapierRigidBody>(null!);
  const j2 = useRef<RapierRigidBody>(null!);
  const j3 = useRef<RapierRigidBody>(null!);
  const card = useRef<RapierRigidBody>(null!);

  const vec = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);
  const ang = useMemo(() => new THREE.Vector3(), []);
  const rot = useMemo(() => new THREE.Vector3(), []);

  const [hovered, setHovered] = useState(false);
  const [dragged, setDragged] = useState<THREE.Vector3 | false>(false);
  const [loadedPhoto, setLoadedPhoto] = useState<HTMLImageElement | null>(null);

  // Optional photoUrl loader
  useEffect(() => {
    if (!photoUrl) {
      setLoadedPhoto(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => setLoadedPhoto(img);
    img.onerror = () => setLoadedPhoto(null);
    img.src = photoUrl;
  }, [photoUrl]);

  // Procedural textures
  const frontTexture = useMemo(
    () => createFrontCardTexture(name, role, affiliation, status, loadedPhoto),
    [name, role, affiliation, status, loadedPhoto]
  );
  const backTexture = useMemo(
    () => createBackCardTexture(name, affiliation),
    [name, affiliation]
  );
  const strapTexture = useMemo(() => createLanyardStrapTexture(), []);

  useEffect(() => {
    return () => {
      frontTexture.dispose();
      backTexture.dispose();
      strapTexture.dispose();
    };
  }, [frontTexture, backTexture, strapTexture]);

  // Smooth Catmull-Rom curve for the lanyard strap
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
      ]),
    []
  );

  // MeshLine geometry & material instantiated cleanly
  const lineGeometry = useMemo(() => new MeshLineGeometry(), []);
  const lineMaterial = useMemo(
    () =>
      new MeshLineMaterial({
        color: new THREE.Color('#ffffff'),
        resolution: new THREE.Vector2(1600, 1600),
        useMap: 1,
        map: strapTexture,
        repeat: new THREE.Vector2(-4, 1),
        lineWidth: 0.28,
      }),
    [strapTexture]
  );

  useEffect(() => {
    return () => {
      lineGeometry.dispose();
      lineMaterial.dispose();
    };
  }, [lineGeometry, lineMaterial]);

  // 5-point physics chain: fixed -> j1 -> j2 -> j3 -> card
  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 0.8]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 0.8]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 0.8]);
  useSphericalJoint(j3, card, [
    [0, 0, 0],
    [0, 1.32, 0],
  ]);

  // Cursor feedback
  useEffect(() => {
    if (dragged) {
      document.body.style.cursor = 'grabbing';
    } else if (hovered) {
      document.body.style.cursor = 'grab';
    } else {
      document.body.style.cursor = '';
    }
    return () => {
      document.body.style.cursor = '';
    };
  }, [hovered, dragged]);

  // Global pointerup safety net so releasing outside the card always ends drag
  useEffect(() => {
    if (!dragged) return;
    const handleGlobalUp = () => {
      setDragged(false);
      card.current?.wakeUp();
    };
    window.addEventListener('pointerup', handleGlobalUp);
    window.addEventListener('pointercancel', handleGlobalUp);
    return () => {
      window.removeEventListener('pointerup', handleGlobalUp);
      window.removeEventListener('pointercancel', handleGlobalUp);
    };
  }, [dragged]);

  useFrame((state, delta) => {
    if (dragged && card.current) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));

      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());

      card.current.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: vec.y - dragged.y,
        z: vec.z - dragged.z,
      });
    }

    if (fixed.current && j1.current && j2.current && j3.current && card.current) {
      // Update lanyard curve control points from physics bodies
      const cardPos = card.current.translation();
      const cardRot = card.current.rotation();
      const q = new THREE.Quaternion(cardRot.x, cardRot.y, cardRot.z, cardRot.w);
      const topAttachment = new THREE.Vector3(0, 1.24, 0).applyQuaternion(q).add(
        new THREE.Vector3(cardPos.x, cardPos.y, cardPos.z)
      );

      const p3 = j3.current.translation();
      const p2 = j2.current.translation();
      const p1 = j1.current.translation();
      const p0 = fixed.current.translation();

      curve.points[0].copy(topAttachment);
      curve.points[1].set(p3.x, p3.y, p3.z);
      curve.points[2].set(p2.x, p2.y, p2.z);
      curve.points[3].set(p1.x, p1.y, p1.z);
      curve.points[4].set(p0.x, p0.y, p0.z);

      lineGeometry.setPoints(curve.getPoints(32));

      // Gentle rotational stabilization so the card settles facing forward
      ang.copy(card.current.angvel());
      rot.copy(card.current.rotation());
      card.current.setAngvel(
        {
          x: ang.x,
          y: ang.y - rot.y * Math.min(0.25, delta * 12),
          z: ang.z,
        },
        true
      );
    }
  });

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    (e.target as HTMLElement & { setPointerCapture?: (id: number) => void })?.setPointerCapture?.(
      e.pointerId
    );
    if (!card.current) return;
    const t = card.current.translation();
    setDragged(new THREE.Vector3().copy(e.point).sub(new THREE.Vector3(t.x, t.y, t.z)));
  };

  const handlePointerUp = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    (e.target as HTMLElement & { releasePointerCapture?: (id: number) => void })?.releasePointerCapture?.(
      e.pointerId
    );
    setDragged(false);
    card.current?.wakeUp();
  };

  const segmentProps = {
    type: 'dynamic' as const,
    canSleep: true,
    colliders: false as const,
    angularDamping: 3.2,
    linearDamping: 2.8,
  };

  return (
    <>
      <group position={[0, 4.15, 0]}>
        {/* Segment 1: Fixed top anchor */}
        <RigidBody ref={fixed} type="fixed" canSleep={true} colliders={false} />

        {/* Segment 2 */}
        <RigidBody position={[0.45, 0, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>

        {/* Segment 3 */}
        <RigidBody position={[0.9, 0, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>

        {/* Segment 4 */}
        <RigidBody position={[1.35, 0, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>

        {/* Segment 5: ID Card Body */}
        <RigidBody
          position={[1.85, 0, 0]}
          ref={card}
          type={dragged ? 'kinematicPosition' : 'dynamic'}
          canSleep={true}
          colliders={false}
          angularDamping={3.2}
          linearDamping={2.8}
        >
          {/* Thick acrylic/PVC mass & collider */}
          <CuboidCollider args={[0.8, 1.16, 0.04]} density={2.4} />

          <group
            onPointerOver={(e) => {
              e.stopPropagation();
              setHovered(true);
            }}
            onPointerOut={() => setHovered(false)}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerMove={(e) => {
              if (dragged) e.stopPropagation();
            }}
          >
            {/* Card core body */}
            <RoundedBox args={[1.6, 2.32, 0.07]} radius={0.08} smoothness={4} castShadow receiveShadow>
              <meshPhysicalMaterial
                color="#0f172a"
                clearcoat={1}
                clearcoatRoughness={0.15}
                roughness={0.3}
                metalness={0.15}
              />
            </RoundedBox>

            {/* Front printed face */}
            <mesh position={[0, 0, 0.037]}>
              <planeGeometry args={[1.52, 2.24]} />
              <meshPhysicalMaterial
                map={frontTexture}
                clearcoat={1}
                clearcoatRoughness={0.15}
                roughness={0.3}
                metalness={0.05}
              />
            </mesh>

            {/* Back printed face */}
            <mesh position={[0, 0, -0.037]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[1.52, 2.24]} />
              <meshPhysicalMaterial
                map={backTexture}
                clearcoat={1}
                clearcoatRoughness={0.15}
                roughness={0.3}
                metalness={0.05}
              />
            </mesh>

            {/* Metallic Card Slot Bracket */}
            <mesh position={[0, 1.18, 0]}>
              <boxGeometry args={[0.38, 0.12, 0.11]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
            </mesh>

            {/* Metallic Ring / Clasp */}
            <mesh position={[0, 1.29, 0]} rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.09, 0.022, 16, 32]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.2} />
            </mesh>

            {/* Strap Clamp */}
            <mesh position={[0, 1.4, 0]}>
              <cylinderGeometry args={[0.048, 0.058, 0.14, 16]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
            </mesh>
          </group>
        </RigidBody>
      </group>

      {/* Lanyard Strap MeshLine */}
      <mesh ref={band} geometry={lineGeometry} material={lineMaterial} />
    </>
  );
}

export default function Lanyard({
  name = 'Faris Arinanta',
  role = 'Embedded Systems & IoT Engineer',
  affiliation = 'FILKOM UB',
  status = 'AVAILABLE',
  photoUrl,
  fov = 21,
  className = '',
}: LanyardProps) {
  return (
    <div className={`relative w-full h-full min-h-[540px] select-none touch-none ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 10], fov }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        dpr={[1.5, 2.5]}
      >
        <ambientLight intensity={1.1} />
        <directionalLight position={[4, 6, 5]} intensity={1.4} />
        <Physics interpolate gravity={[0, -35, 0]} timeStep={1 / 60}>
          <Band
            name={name}
            role={role}
            affiliation={affiliation}
            status={status}
            photoUrl={photoUrl}
          />
        </Physics>
        <Environment resolution={256}>
          <Lightformer
            intensity={2.5}
            color="#ffffff"
            position={[0, -1, 5]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={3}
            color="#e0f2fe"
            position={[-1, -1, 1]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={3}
            color="#fef3c7"
            position={[1, 1, 1]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={8}
            color="#ffffff"
            position={[-10, 0, 14]}
            rotation={[0, Math.PI / 2, Math.PI / 3]}
            scale={[100, 10, 1]}
          />
        </Environment>
      </Canvas>
    </div>
  );
}
