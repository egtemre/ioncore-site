"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";

export default function ThreeIntro() {
  return (
    <div className="fixed inset-0 z-50">
      <Canvas camera={{ position: [0, 0, 3], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <Stars radius={50} depth={20} count={2000} factor={3} fade />

        <mesh>
          <sphereGeometry args={[1, 64, 64]} />
          <meshStandardMaterial />
        </mesh>

        <OrbitControls enablePan={false} enableZoom={false} />
      </Canvas>

      <div className="pointer-events-none absolute left-6 bottom-6 text-white">
        <div className="text-lg font-semibold">IonCore Energy Inc.</div>
        <div className="text-sm opacity-80">Initializing Earth view…</div>
      </div>
    </div>
  );
}
