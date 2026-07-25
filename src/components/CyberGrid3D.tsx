import React, { useEffect, useRef } from 'react';

export default function CyberGrid3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    let time = 0;
    const gridSpeed = 0.0035;

    // Track mouse coordinates for camera parallax damping
    let mouseX = 0;
    let mouseY = 0;
    let targetCameraX = 0;
    let targetCameraY = 0;
    let currentCameraX = 0;
    let currentCameraY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      // Normalize cursor coordinate ratios to [-1, 1] range
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = (e.clientY / window.innerHeight) * 2 - 1;
      targetCameraX = mouseX * 80;
      targetCameraY = mouseY * 40;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 3D rotation projection matrix helper
    function rotate3D(x: number, y: number, z: number, angleX: number, angleY: number, angleZ: number): [number, number, number] {
      // Rotate around X
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      let y1 = y * cosX - z * sinX;
      let z1 = y * sinX + z * cosX;

      // Rotate around Y
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      let x2 = x * cosY - z1 * sinY;
      let z2 = x * sinY + z1 * cosY;

      // Rotate around Z
      const cosZ = Math.cos(angleZ);
      const sinZ = Math.sin(angleZ);
      let x3 = x2 * cosZ - y1 * sinZ;
      let y3 = x2 * sinZ + y1 * cosZ;

      return [x3, y3, z2];
    }

    // Vertex layouts for low-poly wireframes
    const cubeVertices: [number, number, number][] = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1],  [1, -1, 1],  [1, 1, 1],  [-1, 1, 1]
    ];
    const cubeEdges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7]
    ];

    const pyrVertices: [number, number, number][] = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [0, 0, 1.2] // Apex
    ];
    const pyrEdges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [0, 4], [1, 4], [2, 4], [3, 4]
    ];

    const glyphs = ['π', '∑', '√', '∫', '∞', '∆', 'eˣ', 'x²'];

    interface Shape {
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      vz: number;
      rx: number;
      ry: number;
      rz: number;
      vrx: number;
      vry: number;
      vrz: number;
      type: 'cube' | 'pyramid' | 'glyph';
      char: string;
      scale: number;
    }

    const shapes: Shape[] = [];
    const numShapes = 7;
    for (let i = 0; i < numShapes; i++) {
      shapes.push({
        x: (Math.random() - 0.5) * 600,
        y: (Math.random() - 0.5) * 200 - 150, // Float above horizon grid
        z: Math.random() * 400 + 200,
        vx: prefersReducedMotion ? 0 : (Math.random() - 0.5) * 0.4,
        vy: prefersReducedMotion ? 0 : (Math.random() - 0.5) * 0.3,
        vz: prefersReducedMotion ? 0 : (Math.random() - 0.5) * 0.4,
        rx: Math.random() * Math.PI,
        ry: Math.random() * Math.PI,
        rz: Math.random() * Math.PI,
        vrx: prefersReducedMotion ? 0 : (Math.random() - 0.5) * 0.012,
        vry: prefersReducedMotion ? 0 : (Math.random() - 0.5) * 0.012,
        vrz: prefersReducedMotion ? 0 : (Math.random() - 0.5) * 0.008,
        type: i % 3 === 0 ? 'cube' : i % 3 === 1 ? 'pyramid' : 'glyph',
        char: glyphs[i % glyphs.length],
        scale: 35 + Math.random() * 12
      });
    }

    const getColors = () => {
      const isDark = document.documentElement.classList.contains('dark');
      if (isDark) {
        return {
          grid: 'rgba(52, 211, 153, 0.15)',   // glowing Casio emerald
          shapes: 'rgba(0, 240, 255, 0.12)', // glowing neon cyan
          text: 'rgba(52, 211, 153, 0.16)'
        };
      } else {
        return {
          grid: 'rgba(120, 113, 108, 0.08)',   // warm stone slate
          shapes: 'rgba(120, 113, 108, 0.07)', // warm grey lines
          text: 'rgba(120, 113, 108, 0.1)'
        };
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      const colors = getColors();
      const horizon = height * 0.48;
      const gridHeight = height - horizon;

      // 1. Camera Parallax Damping (Lerping)
      currentCameraX += (targetCameraX - currentCameraX) * 0.06;
      currentCameraY += (targetCameraY - currentCameraY) * 0.06;

      // 2. Horizon Perspective Grid
      if (!prefersReducedMotion) {
        time = (time + gridSpeed) % 1.0;
      }

      // Draw horizontal perspective lines
      const numHorizLines = 14;
      for (let i = 0; i < numHorizLines; i++) {
        const z = (i + time) / numHorizLines;
        const y = horizon + Math.pow(z, 2.2) * gridHeight;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.strokeStyle = colors.grid;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw vertical perspective lines (translates based on camera X offset)
      const numVertLines = 28;
      for (let i = -numVertLines / 2; i <= numVertLines / 2; i++) {
        const xHorizon = width / 2 + i * 16 - currentCameraX * 0.2;
        const xBottom = width / 2 + i * 140 - currentCameraX;
        ctx.beginPath();
        ctx.moveTo(xHorizon, horizon);
        ctx.lineTo(xBottom, height);
        ctx.strokeStyle = colors.grid;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // 3. Project and Render 3D Floating Shapes & Glyphs
      const distProj = 420; // Perspective focal depth
      for (let shape of shapes) {
        if (!prefersReducedMotion) {
          shape.x += shape.vx;
          shape.y += shape.vy;
          shape.z += shape.vz;
          shape.rx += shape.vrx;
          shape.ry += shape.vry;
          shape.rz += shape.vrz;

          // Bounce back within viewport bounds
          if (shape.x < -350 || shape.x > 350) shape.vx = -shape.vx;
          if (shape.y < -300 || shape.y > 60) shape.vy = -shape.vy;
          if (shape.z < 150 || shape.z > 600) shape.vz = -shape.vz;
        }

        // Apply camera parallax translations
        const absoluteX = shape.x - currentCameraX * 0.5;
        const absoluteY = shape.y - currentCameraY * 0.5;
        const absoluteZ = shape.z;

        if (shape.type === 'glyph') {
          const depthScale = distProj / absoluteZ;
          const px = width / 2 + (absoluteX * depthScale);
          const py = height / 3.2 + (absoluteY * depthScale);

          if (px >= 0 && px <= width && py >= 0 && py <= height) {
            ctx.font = `bold ${Math.round(shape.scale * depthScale)}px Share Tech Mono, monospace`;
            ctx.fillStyle = colors.text;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(shape.char, px, py);
          }
        } else {
          const vertices = shape.type === 'cube' ? cubeVertices : pyrVertices;
          const edges = shape.type === 'cube' ? cubeEdges : pyrEdges;
          const projectedPoints: [number, number][] = [];

          for (let vertex of vertices) {
            // Rotations
            const rotated = rotate3D(
              vertex[0] * shape.scale, 
              vertex[1] * shape.scale, 
              vertex[2] * shape.scale, 
              shape.rx, 
              shape.ry, 
              shape.rz
            );

            // Translate to shape 3D center and project
            const vAbsX = absoluteX + rotated[0];
            const vAbsY = absoluteY + rotated[1];
            const vAbsZ = absoluteZ + rotated[2];

            const depthScale = distProj / vAbsZ;
            const px = width / 2 + (vAbsX * depthScale);
            const py = height / 3.2 + (vAbsY * depthScale);
            projectedPoints.push([px, py]);
          }

          // Draw wireframe lines
          ctx.beginPath();
          for (let edge of edges) {
            const p1 = projectedPoints[edge[0]];
            const p2 = projectedPoints[edge[1]];
            if (p1 && p2) {
              ctx.moveTo(p1[0], p1[1]);
              ctx.lineTo(p2[0], p2[1]);
            }
          }
          ctx.strokeStyle = colors.shapes;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      style={{ willChange: 'transform' }}
    />
  );
}
