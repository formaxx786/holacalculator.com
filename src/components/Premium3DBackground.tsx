import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

// Individual floating mesh with independent rotation and slow drift
function FloatingShape({ 
  geometry, 
  material, 
  position, 
  scale = 1, 
  speedX = 0.005, 
  speedY = 0.005 
}: { 
  geometry: THREE.BufferGeometry; 
  material: THREE.Material; 
  position: [number, number, number]; 
  scale?: number; 
  speedX?: number; 
  speedY?: number; 
 }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialY = position[1];

  useFrame((state) => {
    if (!meshRef.current) return;
    
    // Rotate object continuously
    meshRef.current.rotation.x += speedX;
    meshRef.current.rotation.y += speedY;

    // Gentle vertical bobbing
    meshRef.current.position.y = initialY + Math.sin(state.clock.getElapsedTime() * 0.5 + position[0]) * 0.25;
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      scale={scale}
      geometry={geometry}
      material={material}
      castShadow
      receiveShadow
    />
  );
}

// Floating Math Glyphs
function FloatingGlyph({ 
  char, 
  position, 
  scale = 1, 
  color = '#34d399' 
}: { 
  char: string; 
  position: [number, number, number]; 
  scale?: number; 
  color?: string; 
}) {
  const textRef = useRef<THREE.Group>(null);
  const initialY = position[1];

  useFrame((state) => {
    if (!textRef.current) return;
    
    // Slow rotational drift
    textRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.3 + position[0]) * 0.3;
    textRef.current.rotation.x = Math.cos(state.clock.getElapsedTime() * 0.2 + position[2]) * 0.15;

    // Bobbing
    textRef.current.position.y = initialY + Math.sin(state.clock.getElapsedTime() * 0.4 + position[0]) * 0.3;
  });

  return (
    <group ref={textRef} position={position}>
      <Text
        fontSize={scale}
        color={color}
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/sharetechmono/v17/J7aRnpN-xpqtF379_t5W-Hn42_O7Vw.woff" // Space Share Tech Mono
      >
        {char}
      </Text>
    </group>
  );
}

// Scene controller that handles cursor parallax and lighting adjustments based on theme
function SceneContent() {
  const groupRef = useRef<THREE.Group>(null);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Sync theme on mount and monitor system changes
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };
    checkTheme();
    
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  // Compute 3D Camera Parallax Inertia
  useFrame((state) => {
    const { x, y } = state.pointer; // Normalized cursor coordinates [-1, 1]
    
    // Smooth camera offset using Linear Interpolation (lerp)
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, x * 1.8, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, y * 1.8, 0.05);
    state.camera.lookAt(0, 0, 0);
  });

  // Cached Geometries
  const torusKnotGeom = new THREE.TorusKnotGeometry(0.8, 0.26, 120, 16);
  const dodecahedronGeom = new THREE.DodecahedronGeometry(0.8, 0);
  const sphereGeom = new THREE.SphereGeometry(0.5, 32, 32);

  // Materials
  // 1. Brushed Dark Titanium (Metalness 0.9, Roughness 0.2)
  const titaniumMaterial = new THREE.MeshStandardMaterial({
    color: isDark ? '#11161d' : '#88847e',
    metalness: 0.95,
    roughness: 0.2,
    flatShading: true,
  });

  // 2. Translucent Frosted Glass Material
  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: isDark ? '#34d399' : '#a8a29e', // matrix emerald green (dark) / stone (light)
    transmission: 0.65,
    roughness: 0.18,
    thickness: 1.6,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    metalness: 0.1,
  });

  return (
    <group ref={groupRef}>
      {/* Studio Lighting System */}
      <ambientLight intensity={isDark ? 0.35 : 0.6} />
      
      {/* Cinematic directional key light */}
      <directionalLight 
        position={[5, 8, 5]} 
        intensity={isDark ? 1.5 : 2.0} 
        castShadow 
      />

      {/* Colored rim lights to create contrast and edge outlines */}
      <pointLight 
        position={[-6, -4, -4]} 
        color={isDark ? '#00f0ff' : '#60a5fa'} // Cyan / Blue glow
        intensity={isDark ? 3.0 : 1.5} 
      />
      <pointLight 
        position={[6, 4, -4]} 
        color={isDark ? '#ec4899' : '#f59e0b'} // Magenta / Amber rim
        intensity={isDark ? 2.5 : 1.0} 
      />

      {/* Primary Floating Frosted Glass Torus Knot */}
      <FloatingShape 
        geometry={torusKnotGeom} 
        material={glassMaterial} 
        position={[-1.6, 0.4, -0.8]} 
        scale={0.9} 
        speedX={0.003} 
        speedY={0.005} 
      />

      {/* Primary Floating Brushed Titanium Dodecahedron */}
      <FloatingShape 
        geometry={dodecahedronGeom} 
        material={titaniumMaterial} 
        position={[1.8, -0.6, -1.0]} 
        scale={1.0} 
        speedX={0.004} 
        speedY={0.002} 
      />

      {/* Minimalist Accent Sphere */}
      <FloatingShape 
        geometry={sphereGeom} 
        material={glassMaterial} 
        position={[0.2, 1.4, -2.0]} 
        scale={0.7} 
        speedX={0.002} 
        speedY={0.003} 
      />

      {/* Floating Math Monolith Glyphs */}
      <FloatingGlyph char="π" position={[-3.0, -1.2, -2.5]} scale={0.7} color={isDark ? 'rgba(52, 211, 153, 0.22)' : 'rgba(120, 113, 108, 0.16)'} />
      <FloatingGlyph char="∫" position={[-0.8, -1.8, -2.0]} scale={0.8} color={isDark ? 'rgba(0, 240, 255, 0.25)' : 'rgba(120, 113, 108, 0.18)'} />
      <FloatingGlyph char="∑" position={[2.8, 1.2, -2.2]} scale={0.75} color={isDark ? 'rgba(52, 211, 153, 0.22)' : 'rgba(120, 113, 108, 0.16)'} />
      <FloatingGlyph char="√" position={[0.5, -1.0, -1.5]} scale={0.65} color={isDark ? 'rgba(236, 72, 153, 0.20)' : 'rgba(120, 113, 108, 0.14)'} />
    </group>
  );
}

export default function Premium3DBackground() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Respect system reduced-motion profile
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  if (prefersReducedMotion) {
    // Render nothing (or clean flat grid) to save processing cycles
    return null;
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        dpr={[1, 1.8]} // Cap pixel ratio to save GPU processing on retina displays
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <SceneContent />
      </Canvas>
    </div>
  );
}
