"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line, OrbitControls } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

const offices = [
  [-2.25, 1.15, 0],
  [2.25, 1.0, -0.15],
  [-2.0, -1.25, 0.1],
  [2.05, -1.3, -0.1],
];

function Core() {
  const group = useRef();

  useFrame((state) => {
    if (!group.current) return;

    group.current.rotation.y =
      state.clock.elapsedTime * 0.12;

    group.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.25) * 0.04;
  });

  return (
    <group ref={group}>
      {/* Outer ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.82, 0.012, 16, 96]} />
        <meshBasicMaterial
          color="#d4a24c"
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Main core */}
      <mesh>
        <sphereGeometry args={[0.55, 48, 48]} />
        <meshStandardMaterial
          color="#f5f7f5"
          roughness={0.2}
          metalness={0.25}
        />
      </mesh>

      {/* Inner gold shell */}
      <mesh scale={1.035}>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshBasicMaterial
          color="#d4a24c"
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Small central point */}
      <mesh>
        <sphereGeometry args={[0.12, 24, 24]} />
        <meshBasicMaterial color="#d4a24c" />
      </mesh>
    </group>
  );
}

function OfficeNode({ position }) {
  const node = useRef();

  useFrame((state) => {
    if (!node.current) return;

    const pulse =
      1 + Math.sin(state.clock.elapsedTime * 1.8 + position[0]) * 0.08;

    node.current.scale.setScalar(pulse);
  });

  return (
    <group ref={node} position={position}>
      {/* Connection point */}
      <mesh>
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshStandardMaterial
          color="#d4a24c"
          emissive="#d4a24c"
          emissiveIntensity={0.35}
          roughness={0.3}
        />
      </mesh>

      {/* Subtle outer ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.28, 0.008, 12, 48]} />
        <meshBasicMaterial
          color="#d4a24c"
          transparent
          opacity={0.35}
        />
      </mesh>
    </group>
  );
}

function Connection({ position }) {
  return (
    <Line
      points={[
        [0, 0, 0],
        position,
      ]}
      color="#d4a24c"
      transparent
      opacity={0.32}
      lineWidth={1}
    />
  );
}

function ProcurementNetworkScene() {
  return (
    <>
      <ambientLight intensity={1.4} />

      <directionalLight
        position={[3, 5, 4]}
        intensity={2}
      />

      <pointLight
        position={[0, 0, 2]}
        intensity={1.2}
        distance={6}
      />

      <Float
        speed={0.8}
        rotationIntensity={0.08}
        floatIntensity={0.35}
      >
        <Core />

        {offices.map((position, index) => (
          <OfficeNode
            key={`office-${index}`}
            position={position}
          />
        ))}

        {offices.map((position, index) => (
          <Connection
            key={`connection-${index}`}
            position={position}
          />
        ))}
      </Float>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableRotate={true}
        autoRotate
        autoRotateSpeed={0.25}
        minPolarAngle={Math.PI / 2.4}
        maxPolarAngle={Math.PI / 1.7}
      />
    </>
  );
}

export default function ProcurementNetwork() {
  return (
    <div className="procurement-3d">
      <Canvas
        camera={{
          position: [0, 0, 6],
          fov: 42,
        }}
        dpr={[1, 1.5]}
      >
        <ProcurementNetworkScene />
      </Canvas>
    </div>
  );
}