"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Points, PointMaterial, Text, Sparkles } from "@react-three/drei";
import * as THREE from "three";

// Animated claw arm
function ClawArm({ position, rotation, color }: { position: [number, number, number]; rotation: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position} rotation={rotation}>
        <cylinderGeometry args={[0.05, 0.08, 1.5, 8]} />
        <meshStandardMaterial 
          color={color} 
          emissive={color}
          emissiveIntensity={0.5}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    </Float>
  );
}

// Neural network node
function NeuralNode({ position, color }: { position: [number, number, number]; color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.2);
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.08, 16, 16]} />
      <meshStandardMaterial 
        color={color}
        emissive={color}
        emissiveIntensity={1}
      />
    </mesh>
  );
}

// Neural connections
function NeuralConnections() {
  const points = useMemo(() => {
    const positions = new Float32Array(30 * 3);
    for (let i = 0; i < 30; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 4;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 3;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2;
    }
    return positions;
  }, []);

  return (
    <Points positions={points} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#00ff99"
        size={0.05}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

// Road particles
function RoadParticles() {
  const ref = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const positions = new Float32Array(100 * 3);
    const colors = new Float32Array(100 * 3);
    
    for (let i = 0; i < 100; i++) {
      // Road path - curving from bottom left to top right
      const t = i / 100;
      positions[i * 3] = -3 + t * 6 + (Math.random() - 0.5) * 0.5;
      positions[i * 3 + 1] = -2 + t * 4 + (Math.random() - 0.5) * 0.3;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2;
      
      // Gradient colors from red to blue to green
      if (t < 0.33) {
        colors[i * 3] = 1;
        colors[i * 3 + 1] = 0;
        colors[i * 3 + 2] = 0.13;
      } else if (t < 0.66) {
        colors[i * 3] = 0;
        colors[i * 3 + 1] = 0.87;
        colors[i * 3 + 2] = 1;
      } else {
        colors[i * 3] = 0;
        colors[i * 3 + 1] = 1;
        colors[i * 3 + 2] = 0.6;
      }
    }
    return { positions, colors };
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <Points ref={ref} positions={particles.positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        vertexColors
        size={0.08}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

// Main 3D Scene
function Scene() {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00ddff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff0022" />
      <spotLight position={[0, 10, 0]} intensity={0.5} color="#00ff99" />

      {/* Central AI Claw */}
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <group position={[2, 0, 0]}>
          {/* Claw body */}
          <mesh>
            <sphereGeometry args={[0.5, 32, 32]} />
            <meshStandardMaterial
              color="#0a0a0f"
              metalness={0.9}
              roughness={0.1}
              emissive="#00ddff"
              emissiveIntensity={0.2}
            />
          </mesh>
          
          {/* Claw arms */}
          <ClawArm position={[0.6, 0.3, 0]} rotation={[0, 0, -0.5]} color="#00ddff" />
          <ClawArm position={[-0.6, 0.3, 0]} rotation={[0, 0, 0.5]} color="#00ddff" />
          <ClawArm position={[0, 0.6, 0.3]} rotation={[0.5, 0, 0]} color="#ff0022" />
          <ClawArm position={[0, 0.6, -0.3]} rotation={[-0.5, 0, 0]} color="#ff0022" />
          
          {/* Neural nodes */}
          <NeuralNode position={[1, 0.5, 0]} color="#00ff99" />
          <NeuralNode position={[-1, 0.5, 0]} color="#00ff99" />
          <NeuralNode position={[0, 1, 0.5]} color="#00ff99" />
          <NeuralNode position={[0, 1, -0.5]} color="#00ff99" />
          <NeuralNode position={[0.5, -0.5, 0.5]} color="#ff0022" />
          <NeuralNode position={[-0.5, -0.5, -0.5]} color="#ff0022" />
          
          {/* Neural network */}
          <NeuralConnections />
        </group>
      </Float>

      {/* Road particles */}
      <RoadParticles />

      {/* Sparkles */}
      <Sparkles
        count={100}
        scale={10}
        size={2}
        speed={0.5}
        color="#00ddff"
      />

      {/* Distant bay/gateway representation */}
      <Float speed={0.5} rotationIntensity={0.1} floatIntensity={0.2}>
        <group position={[-3, 1, -1]}>
          <mesh>
            <torusGeometry args={[0.8, 0.1, 16, 100]} />
            <meshStandardMaterial
              color="#00ddff"
              emissive="#00ddff"
              emissiveIntensity={0.5}
              transparent
              opacity={0.6}
            />
          </mesh>
        </group>
      </Float>
    </>
  );
}

// Main export
export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <Scene />
    </Canvas>
  );
}
