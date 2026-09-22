import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useSovereign, type CameraPreset } from "@/lib/sovereign";
import { MotionDriver, SovereignModel } from "./model";

const POSES: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number] }> = {
  hero: { pos: [560, 380, 720], target: [0, 90, 0] },
  open: { pos: [420, 300, 780], target: [0, 100, 20] },
  top: { pos: [0, 980, 40], target: [0, 80, 0] },
  rear: { pos: [180, 210, -640], target: [0, 120, -180] },
  detail: { pos: [220, 160, 280], target: [0, 120, -200] },
};

function CameraDirector() {
  const preset = useSovereign((s) => s.camera);
  const { camera } = useThree();
  const controls = useThree((s) => s.controls) as unknown as {
    target: THREE.Vector3;
    update: () => void;
  } | null;
  const dest = useRef(new THREE.Vector3(...POSES.hero.pos));
  const look = useRef(new THREE.Vector3(...POSES.hero.target));

  useEffect(() => {
    const p = POSES[preset];
    dest.current.set(...p.pos);
    look.current.set(...p.target);
  }, [preset]);

  useFrame((_, dt) => {
    const k = 1 - Math.exp(-2.4 * Math.min(dt, 0.1));
    camera.position.lerp(dest.current, k);
    if (controls) {
      controls.target.lerp(look.current, k);
      controls.update();
    }
  });
  return null;
}

function Lights() {
  const key = useRef<THREE.DirectionalLight>(null);
  useEffect(() => {
    const l = key.current;
    if (!l) return;
    const cam = l.shadow.camera as THREE.OrthographicCamera;
    cam.left = -520;
    cam.right = 520;
    cam.top = 520;
    cam.bottom = -520;
    cam.near = 10;
    cam.far = 1800;
    cam.updateProjectionMatrix();
  }, []);
  return (
    <>
      <ambientLight intensity={0.28} color="#cfc6b8" />
      <hemisphereLight args={["#e8e0d4", "#2a241c", 0.45]} />
      <directionalLight
        ref={key}
        position={[420, 720, 380]}
        intensity={1.55}
        color="#fff6ea"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-360, 240, -280]} intensity={0.38} color="#9bb0c8" />
      <directionalLight position={[0, 200, 500]} intensity={0.22} color="#ffe8c8" />
    </>
  );
}

export function Studio() {
  const autoRotate = useSovereign((s) => s.autoRotate);
  const setSelected = useSovereign((s) => s.setSelected);

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: POSES.hero.pos, fov: 30, near: 2, far: 5000 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, localClippingEnabled: true }}
      onPointerMissed={() => setSelected(null)}
      style={{ touchAction: "none" }}
    >
      <color attach="background" args={["#141210"]} />
      <fog attach="fog" args={["#141210", 1400, 3400]} />
      <Lights />
      <SovereignModel />
      <MotionDriver />
      <ContactShadows
        position={[0, 0.2, 0]}
        opacity={0.42}
        scale={1600}
        blur={2.2}
        far={280}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]} receiveShadow>
        <circleGeometry args={[2200, 48]} />
        <meshStandardMaterial color="#121110" roughness={1} metalness={0} />
      </mesh>
      <CameraDirector />
      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.08}
        minDistance={280}
        maxDistance={1800}
        maxPolarAngle={Math.PI / 2.05}
        autoRotate={autoRotate}
        autoRotateSpeed={0.45}
        target={[0, 90, 0]}
      />
    </Canvas>
  );
}
