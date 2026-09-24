import React, { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function ParticleSphere() {
  const pointsRef = useRef();
  const geometryRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event) => {
      // Normalize mouse coordinates (-1 to 1)
      mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", handleMouseMove);
    return () => window.removeEventListener("pointermove", handleMouseMove);
  }, []);

  const count = 1200;
  const [positions, initialPositions, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const ipos = new Float32Array(count * 3);
    const sp = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      // Golden ratio distribution to make particles evenly spaced on a sphere
      const phi = Math.acos(1 - 2 * (i / count));
      const theta = Math.sqrt(count * Math.PI) * phi;
      const r = 2.2;
      
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      
      ipos[i * 3] = x;
      ipos[i * 3 + 1] = y;
      ipos[i * 3 + 2] = z;
      
      sp[i] = Math.random() * 0.5 + 0.5;
    }
    return [pos, ipos, sp];
  }, []);

  // Safely assign attribute to bufferGeometry in a render-safe lifecycle hook
  useEffect(() => {
    if (geometryRef.current) {
      const attribute = new THREE.BufferAttribute(positions, 3);
      geometryRef.current.setAttribute("position", attribute);
    }
  }, [positions]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (!pointsRef.current || !geometryRef.current) return;

    // Smooth rotation
    pointsRef.current.rotation.y = time * 0.08;
    pointsRef.current.rotation.x = time * 0.04;

    // Safety checks to prevent runtime errors during initialization frames
    const positionAttr = geometryRef.current.attributes.position;
    if (!positionAttr || !positionAttr.array) return;
    
    const positionsArray = positionAttr.array;
    const mx = mouse.current.x * 1.5;
    const my = mouse.current.y * 1.5;
    
    // Smooth transition towards mouse offset
    pointsRef.current.position.x += (mx - pointsRef.current.position.x) * 0.05;
    pointsRef.current.position.y += (my - pointsRef.current.position.y) * 0.05;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const x = initialPositions[idx];
      const y = initialPositions[idx + 1];
      const z = initialPositions[idx + 2];
      
      // Add subtle noise/oscillation to each particle
      const factor = Math.sin(time * speeds[i] * 1.5 + x) * 0.15;
      positionsArray[idx] = x * (1 + factor);
      positionsArray[idx + 1] = y * (1 + factor);
      positionsArray[idx + 2] = z * (1 + factor);
    }
    
    positionAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry ref={geometryRef} />
      <pointsMaterial
        size={0.055}
        color="#eab308" // tailwind yellow-500
        sizeAttenuation={true}
        transparent={true}
        opacity={0.65}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function ThreeDCanvas() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none">
      <Canvas camera={{ position: [0, 0, 4.2], fov: 60 }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <ParticleSphere />
      </Canvas>
    </div>
  );
}
