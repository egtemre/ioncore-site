"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Stars, useTexture } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";

function latLonToVec3(lat: number, lon: number, radius: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);

  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);

  return new THREE.Vector3(x, y, z);
}

function Pin({
  position,
  portalActive,
}: {
  position: THREE.Vector3;
  portalActive: boolean;
}) {
  const ringRef = useRef<THREE.Mesh>(null);
  const portalRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (ringRef.current) {
      const s = 1 + (Math.sin(t * 2.0) + 1) * 0.35;
      ringRef.current.scale.set(s, s, s);
      const mat = ringRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.55 - (Math.sin(t * 2.0) + 1) * 0.22;
    }
  });

  useEffect(() => {
    if (!portalRef.current) return;

    const mat = portalRef.current.material as THREE.MeshBasicMaterial;
    mat.opacity = 0;

    if (portalActive) {
      gsap.fromTo(
        portalRef.current.scale,
        { x: 0.6, y: 0.6, z: 0.6 },
        { x: 8, y: 8, z: 8, duration: 0.9, ease: "power3.in" }
      );
      gsap.to(mat, { opacity: 0.75, duration: 0.25, ease: "power2.out" });
      gsap.to(mat, { opacity: 0, duration: 0.65, ease: "power2.in", delay: 0.25 });
    }
  }, [portalActive]);

  return (
    <group position={position.toArray()}>
      {/* Pin dot */}
      <mesh>
        <sphereGeometry args={[0.01, 16, 16]} />
        <meshBasicMaterial color="red" />
      </mesh>

      {/* Pulse ring */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]}>
        <ringGeometry args={[0.02, 0.035, 48]} />
        <meshBasicMaterial
          color="red"
          transparent
          opacity={0.35}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Portal ring */}
      <mesh ref={portalRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 0]}>
        <ringGeometry args={[0.07, 0.11, 64]} />
        <meshBasicMaterial
          color="white"
          transparent
          opacity={0}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function AtmosphereGlow() {
  return (
    <mesh scale={[1.15, 1.15, 1.15]}>
      <sphereGeometry args={[1, 64, 64]} />
      <meshBasicMaterial
        color="#4db8ff"
        transparent
        opacity={0.12}
        side={THREE.BackSide}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

function EarthScene({
  onStartZoom,
  markerPos,
  portalActive,
}: {
  onStartZoom: () => void;
  markerPos: THREE.Vector3;
  portalActive: boolean;
}) {
  const earthMap = useTexture("/textures/earth_day.jpg");
  const earthRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  const rotationSpeed = useRef(0.08);

  useFrame((_, delta) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * rotationSpeed.current;
    }
  });

  useEffect(() => {
    const t = setTimeout(() => {
      onStartZoom();
      gsap.to(rotationSpeed, { current: 0, duration: 1.6, ease: "power2.out" });
    }, 1800);

    return () => clearTimeout(t);
  }, [onStartZoom]);

  return (
    <group>
      <mesh ref={earthRef}>
        <sphereGeometry args={[1, 128, 128]} />
        <meshStandardMaterial 
          map={earthMap}
          roughness={0.7}
          metalness={0.1}
        />
        <Pin position={markerPos} portalActive={portalActive} />
      </mesh>
      <AtmosphereGlow />
    </group>
  );
}

function CameraZoomController({
  enabled,
  targetWorld,
  onZoomComplete,
}: {
  enabled: boolean;
  targetWorld: THREE.Vector3;
  onZoomComplete: () => void;
}) {
  const { camera } = useThree();

  useEffect(() => {
    if (!enabled) return;

    const dir = targetWorld.clone().normalize();
    const camTarget = targetWorld.clone().add(dir.multiplyScalar(1.1));
    const lookAt = targetWorld.clone();

    const tl = gsap.timeline({ onComplete: onZoomComplete });

    tl.to(
      camera.position,
      {
        x: camTarget.x,
        y: camTarget.y,
        z: camTarget.z,
        duration: 3.8,
        ease: "power3.inOut",
        onUpdate: () => camera.lookAt(lookAt),
      },
      0
    );

    tl.to(
      camera,
      {
        fov: 38,
        duration: 3.8,
        ease: "power3.inOut",
        onUpdate: () => camera.updateProjectionMatrix(),
      },
      0
    );

    return () => {
      tl.kill();
    };
  }, [enabled, targetWorld, camera, onZoomComplete]);

  return null;
}

export default function ThreeIntro({ onFinish }: { onFinish: () => void }) {
  const [zoom, setZoom] = useState(false);
  const [portal, setPortal] = useState(false);
  const [fade, setFade] = useState(false);

  const markerWorld = useMemo(() => {
    const lat = 43.8971;
    const lon = -74.8;
    const yawOffsetDeg = -7;

    const p = latLonToVec3(lat, lon, 1.02);
    const yaw = (yawOffsetDeg * Math.PI) / 180;
    return p.applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
  }, []);

  const finishNow = () => {
    // skip veya portal sonrası kapanış
    setFade(true);
    setTimeout(() => onFinish(), 450);
  };

  const handleZoomComplete = () => {
    setPortal(true);
    setFade(true);
    setTimeout(() => onFinish(), 650);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black">
      <Canvas camera={{ position: [0, 0, 3], fov: 45 }} style={{ background: '#000000' }}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 3, 5]} intensity={1.8} color="#ffffff" />
        <directionalLight position={[-3, -2, -5]} intensity={0.3} color="#4db8ff" />
        <Stars radius={80} depth={50} count={4000} factor={4} fade speed={0.5} />

        <EarthScene
          onStartZoom={() => setZoom(true)}
          markerPos={markerWorld}
          portalActive={portal}
        />

        <CameraZoomController
          enabled={zoom}
          targetWorld={markerWorld}
          onZoomComplete={handleZoomComplete}
        />

        <OrbitControls enablePan={false} enableZoom={false} enabled={!zoom} />
      </Canvas>

      {/* Skip button */}
      <button
        onClick={finishNow}
        className="absolute right-6 top-6 rounded-xl border border-white/15 bg-black/35 px-4 py-2 text-sm font-semibold text-white backdrop-blur hover:bg-black/50"
      >
        Skip Intro
      </button>

      {/* Overlay yazılar */}
      <div className="pointer-events-none absolute left-6 bottom-6 text-white">
        <div className="text-lg font-semibold">IonCore Energy Inc.</div>
        <div className="text-sm opacity-80">
          {zoom ? "Approaching Oshawa, Ontario…" : "Locating Oshawa, Ontario…"}
        </div>
      </div>

      {zoom && (
        <div className="pointer-events-none absolute left-1/2 top-10 -translate-x-1/2 text-white">
          <div className="rounded-xl border border-white/15 bg-black/40 px-4 py-2 backdrop-blur">
            <div className="text-xs uppercase tracking-widest opacity-70">Canada</div>
            <div className="text-lg font-semibold">Oshawa, Ontario</div>
          </div>
        </div>
      )}

      {/* Fade overlay */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          fade ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(circle at center, rgba(255,255,255,0.22) 0%, rgba(0,0,0,0.92) 55%, rgba(0,0,0,1) 100%)",
        }}
      />
    </div>
  );
}
