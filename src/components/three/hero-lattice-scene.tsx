"use client";

import { Edges } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

type LatticeSceneProps = {
  isFocused: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  frameloop: "always" | "demand";
};

const NODE_COORDS: [number, number, number][] = (() => {
  const coords: [number, number, number][] = [];
  const xs = [-1.15, -0.38, 0.38, 1.15];
  const zs = [-1.15, -0.38, 0.38, 1.15];
  for (const x of xs) {
    for (const z of zs) {
      coords.push([x, -0.92, z]);
      coords.push([x * 0.72, 0.92, z * 0.72]);
    }
  }
  return coords;
})();

const CONDUIT_SEGMENTS: [number, number, number][] = [
  [-1.1, -0.92, -1.1],
  [-1.1, 0.92, -1.1],
  [1.1, -0.92, -1.1],
  [1.1, 0.92, -1.1],
  [-1.1, -0.92, 1.1],
  [-1.1, 0.92, 1.1],
  [1.1, -0.92, 1.1],
  [1.1, 0.92, 1.1],
  [0, -1.15, 0],
  [0, 1.15, 0],
];

function ModularSystemLattice({
  isFocused,
  pointerRef,
}: {
  isFocused: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const topLayerRef = useRef<THREE.Group>(null);
  const midLayerRef = useRef<THREE.Group>(null);
  const bottomLayerRef = useRef<THREE.Group>(null);
  const coreOctaRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);

  const conduitGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(CONDUIT_SEGMENTS.length * 3);
    CONDUIT_SEGMENTS.forEach((pt, index) => {
      positions[index * 3] = pt[0];
      positions[index * 3 + 1] = pt[1];
      positions[index * 3 + 2] = pt[2];
    });
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geometry;
  }, []);

  useEffect(() => {
    return () => {
      conduitGeometry.dispose();
    };
  }, [conduitGeometry]);

  useEffect(() => {
    const instanced = nodesRef.current;
    if (!instanced) return;

    const dummy = new THREE.Object3D();
    NODE_COORDS.forEach(([x, y, z], idx) => {
      dummy.position.set(x, y, z);
      dummy.scale.setScalar(idx % 5 === 0 ? 1.45 : 1);
      dummy.updateMatrix();
      instanced.setMatrixAt(idx, dummy.matrix);
    });
    instanced.instanceMatrix.needsUpdate = true;
  }, []);

  useFrame((state, delta) => {
    const root = rootGroupRef.current;
    if (!root) return;

    const clampedDelta = Math.min(delta, 0.05);
    const elapsed = state.clock.elapsedTime;
    const scrollProgress =
      typeof window !== "undefined" ? Math.min(window.scrollY / 650, 1) : 0;

    // Gentle continuous orbital drift + cursor tilt response
    const targetRotY = elapsed * (isFocused ? 0.22 : 0.14) + pointerRef.current.x * 0.35;
    const targetRotX = 0.42 + pointerRef.current.y * 0.22;

    root.rotation.y = THREE.MathUtils.damp(root.rotation.y, targetRotY, 4.5, clampedDelta);
    root.rotation.x = THREE.MathUtils.damp(root.rotation.x, targetRotX, 4.5, clampedDelta);

    // Subtle vertical breathing + scroll-linked architectural layer separation
    const spread = 0.92 + scrollProgress * 0.34 + Math.sin(elapsed * 0.9) * 0.035;
    if (topLayerRef.current) {
      topLayerRef.current.position.y = THREE.MathUtils.damp(
        topLayerRef.current.position.y,
        spread,
        5,
        clampedDelta
      );
    }
    if (bottomLayerRef.current) {
      bottomLayerRef.current.position.y = THREE.MathUtils.damp(
        bottomLayerRef.current.position.y,
        -spread,
        5,
        clampedDelta
      );
    }
    if (midLayerRef.current) {
      midLayerRef.current.rotation.y = THREE.MathUtils.damp(
        midLayerRef.current.rotation.y,
        -elapsed * 0.18,
        4,
        clampedDelta
      );
    }

    if (coreOctaRef.current) {
      coreOctaRef.current.rotation.y += clampedDelta * (isFocused ? 0.9 : 0.45);
      coreOctaRef.current.rotation.z += clampedDelta * 0.2;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z -= clampedDelta * (isFocused ? 0.5 : 0.22);
    }
  });

  return (
    <group ref={rootGroupRef} rotation={[0.42, 0.6, 0]}>
      {/* Vertical structural data-bus conduits */}
      <lineSegments geometry={conduitGeometry}>
        <lineBasicMaterial color="#7dd3fc" transparent opacity={0.22} />
      </lineSegments>

      {/* 32 instanced architectural grid nodes (single draw call) */}
      <instancedMesh
        ref={nodesRef}
        args={[undefined, undefined, NODE_COORDS.length]}
      >
        <boxGeometry args={[0.045, 0.045, 0.045]} />
        <meshBasicMaterial color="#7dd3fc" transparent opacity={0.8} />
      </instancedMesh>

      {/* Top Tier: Presentation / Angular & React Plane */}
      <group ref={topLayerRef} position={[0, 0.92, 0]}>
        <mesh>
          <boxGeometry args={[2.2, 0.08, 2.2]} />
          <meshStandardMaterial
            color="#12161f"
            roughness={0.55}
            metalness={0.25}
            transparent
            opacity={0.86}
          />
          <Edges threshold={15} color="#f4f4f0" />
        </mesh>
        {/* Subtle inset UI grid frame */}
        <mesh position={[0, 0.06, 0]}>
          <boxGeometry args={[1.45, 0.02, 1.45]} />
          <meshBasicMaterial color="#7dd3fc" transparent opacity={0.08} />
          <Edges threshold={15} color="#7dd3fc" />
        </mesh>
      </group>

      {/* Middle Tier: Domain & .NET API Core */}
      <group ref={midLayerRef} position={[0, 0, 0]}>
        <mesh>
          <boxGeometry args={[2.45, 0.06, 2.45]} />
          <meshBasicMaterial color="#171a21" transparent opacity={0.45} />
          <Edges
            threshold={15}
            color={isFocused ? "#f0b84f" : "#e5a93c"}
          />
        </mesh>

        {/* Orbital Amber Caliper Ring */}
        <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.88, 0.014, 8, 48]} />
          <meshBasicMaterial
            color="#e5a93c"
            transparent
            opacity={isFocused ? 0.95 : 0.68}
          />
        </mesh>

        {/* Central Core Prism */}
        <mesh ref={coreOctaRef}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color="#1e1b14"
            emissive="#e5a93c"
            emissiveIntensity={isFocused ? 0.55 : 0.28}
            roughness={0.35}
            metalness={0.4}
          />
          <Edges threshold={15} color="#e5a93c" />
        </mesh>
      </group>

      {/* Bottom Tier: Data & AI Persistence Plane */}
      <group ref={bottomLayerRef} position={[0, -0.92, 0]}>
        <mesh>
          <boxGeometry args={[2.55, 0.09, 2.55]} />
          <meshStandardMaterial
            color="#101319"
            roughness={0.6}
            metalness={0.2}
            transparent
            opacity={0.92}
          />
          <Edges threshold={15} color="#7dd3fc" />
        </mesh>
        <mesh position={[0, -0.06, 0]}>
          <boxGeometry args={[1.65, 0.025, 1.65]} />
          <meshBasicMaterial color="#e5a93c" transparent opacity={0.07} />
          <Edges threshold={15} color="#525866" />
        </mesh>
      </group>
    </group>
  );
}

export default function HeroLatticeScene({
  isFocused,
  pointerRef,
  frameloop,
}: LatticeSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={frameloop}
      camera={{ position: [0, 0.35, 5.4], fov: 38 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "default",
      }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 4]} intensity={1.15} color="#f4f4f0" />
      <directionalLight position={[-4, -3, -2]} intensity={0.55} color="#7dd3fc" />
      <pointLight position={[0, 0, 2]} intensity={0.8} color="#e5a93c" distance={6} />
      <ModularSystemLattice isFocused={isFocused} pointerRef={pointerRef} />
    </Canvas>
  );
}
