import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { usePostHog } from "@posthog/react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import {
  BASE_TOP,
  BODY_TOP,
  D,
  HINGE_X,
  HINGE_Z,
  liftFromOpen,
  tiltFromOpen,
  useSovereign,
  type PartId,
} from "@/lib/sovereign";
import { HelixCurve } from "./helix";
import { useStudioMaterials, type StudioMats } from "./materials";

function vis(isolated: PartId | null, id: PartId) {
  return isolated === null || isolated === id;
}

function useSelect(id: PartId) {
  const setSelected = useSovereign((s) => s.setSelected);
  const posthog = usePostHog();
  return {
    onClick: (e: { stopPropagation: () => void; delta: number }) => {
      e.stopPropagation();
      setSelected(id);
      // A large pointer delta is an orbit drag, not a tap on the part.
      if (e.delta <= 2) posthog.capture("part_inspected", { part_id: id });
    },
  };
}

export function SovereignModel() {
  const mats = useStudioMaterials();
  const isolated = useSovereign((s) => s.isolated);
  const explode = useSovereign((s) => s.explode);
  const cutaway = useSovereign((s) => s.cutaway);

  const clip = useMemo(() => {
    const p = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);
    return p;
  }, []);

  useMemo(() => {
    for (const m of Object.values(mats)) {
      m.clippingPlanes = [clip];
      m.clipShadows = true;
    }
  }, [mats, clip]);

  useFrame(() => {
    clip.constant = cutaway ? 0 : -10000;
  });

  return (
    <group>
      <Pyramid mats={mats} isolated={isolated} explode={explode} />
      <WalnutBody mats={mats} isolated={isolated} explode={explode} />
      <Vault mats={mats} isolated={isolated} explode={explode} />
      <Cassette mats={mats} isolated={isolated} explode={explode} />
      <Hinges mats={mats} isolated={isolated} explode={explode} />
      <Latch mats={mats} isolated={isolated} explode={explode} />
      <Electronics mats={mats} isolated={isolated} explode={explode} />
    </group>
  );
}

function Pyramid({
  mats,
  isolated,
  explode,
}: {
  mats: StudioMats;
  isolated: PartId | null;
  explode: number;
}) {
  const marbleSel = useSelect("marble");
  const pyrSel = useSelect("pyramid");
  const y1 = D.marbleH / 2;
  const y2 = D.marbleH + D.t2h / 2;
  const y3 = D.marbleH + D.t2h + D.t3h / 2;
  const y4 = D.marbleH + D.t2h + D.t3h + D.t4h / 2;

  return (
    <group>
      {vis(isolated, "marble") && (
        <RoundedBox
          args={[D.marble, D.marbleH, D.marble]}
          radius={2.2}
          smoothness={4}
          position={[0, y1 - explode * 28, 0]}
          castShadow
          receiveShadow
          material={mats.marble}
          {...marbleSel}
        />
      )}
      {vis(isolated, "pyramid") && (
        <group>
          <RoundedBox
            args={[D.t2, D.t2h, D.t2]}
            radius={3}
            smoothness={4}
            position={[0, y2 - explode * 14, 0]}
            castShadow
            receiveShadow
            material={mats.walnut}
            {...pyrSel}
          />
          <RoundedBox
            args={[D.t3, D.t3h, D.t3]}
            radius={3}
            smoothness={4}
            position={[0, y3 - explode * 6, 0]}
            castShadow
            receiveShadow
            material={mats.walnut}
            {...pyrSel}
          />
          <RoundedBox
            args={[D.t4, D.t4h, D.t4]}
            radius={2.6}
            smoothness={4}
            position={[0, y4, 0]}
            castShadow
            receiveShadow
            material={mats.walnut}
            {...pyrSel}
          />
        </group>
      )}
    </group>
  );
}

function WalnutBody({
  mats,
  isolated,
  explode,
}: {
  mats: StudioMats;
  isolated: PartId | null;
  explode: number;
}) {
  const sel = useSelect("body");
  if (!vis(isolated, "body")) return null;
  const y = BASE_TOP + D.bodyH / 2 + explode * 36;
  const w = D.body;
  const h = D.bodyH;
  const rail = 28;
  const lip = 10;
  const lipH = 6;
  return (
    <group position={[0, y, 0]} {...sel}>
      <RoundedBox args={[w, h, rail]} radius={2} smoothness={3} position={[0, 0, w / 2 - rail / 2]} castShadow receiveShadow material={mats.walnut} />
      <RoundedBox args={[w, h, rail]} radius={2} smoothness={3} position={[0, 0, -(w / 2 - rail / 2)]} castShadow receiveShadow material={mats.walnut} />
      <RoundedBox args={[rail, h, w - 2 * rail]} radius={2} smoothness={3} position={[-(w / 2 - rail / 2), 0, 0]} castShadow receiveShadow material={mats.walnut} />
      <RoundedBox args={[rail, h, w - 2 * rail]} radius={2} smoothness={3} position={[w / 2 - rail / 2, 0, 0]} castShadow receiveShadow material={mats.walnut} />
      <RoundedBox args={[w, lipH, lip]} radius={1.2} smoothness={3} position={[0, h / 2 - lipH / 2, w / 2 - lip / 2]} material={mats.walnut} castShadow />
      <RoundedBox args={[w, lipH, lip]} radius={1.2} smoothness={3} position={[0, h / 2 - lipH / 2, -(w / 2 - lip / 2)]} material={mats.walnut} castShadow />
      <RoundedBox args={[lip, lipH, w - 2 * lip]} radius={1.2} smoothness={3} position={[-(w / 2 - lip / 2), h / 2 - lipH / 2, 0]} material={mats.walnut} castShadow />
      <RoundedBox args={[lip, lipH, w - 2 * lip]} radius={1.2} smoothness={3} position={[w / 2 - lip / 2, h / 2 - lipH / 2, 0]} material={mats.walnut} castShadow />
    </group>
  );
}

function Vault({
  mats,
  isolated,
  explode,
}: {
  mats: StudioMats;
  isolated: PartId | null;
  explode: number;
}) {
  const vSel = useSelect("vault");
  const fSel = useSelect("felt");
  const y = BASE_TOP + 6 + D.vaultD / 2 + explode * 18;
  const t = 0.9;
  const s = D.vault;
  const d = D.vaultD;
  return (
    <group>
      {vis(isolated, "vault") && (
        <group position={[0, y, 0]} {...vSel}>
          <mesh position={[0, -d / 2, 0]} receiveShadow material={mats.copper} castShadow>
            <boxGeometry args={[s, t, s]} />
          </mesh>
          <mesh position={[0, 0, s / 2]} material={mats.copper} castShadow>
            <boxGeometry args={[s, d, t]} />
          </mesh>
          <mesh position={[0, 0, -s / 2]} material={mats.copper} castShadow>
            <boxGeometry args={[s, d, t]} />
          </mesh>
          <mesh position={[-s / 2, 0, 0]} material={mats.copper} castShadow>
            <boxGeometry args={[t, d, s]} />
          </mesh>
          <mesh position={[s / 2, 0, 0]} material={mats.copper} castShadow>
            <boxGeometry args={[t, d, s]} />
          </mesh>
          <mesh position={[0, d / 2 + 0.8, 0]} material={mats.copper}>
            <boxGeometry args={[s - 6, 1.6, s - 6]} />
          </mesh>
        </group>
      )}
      {vis(isolated, "felt") && (
        <group position={[0, y, 0]} {...fSel}>
          <mesh position={[0, -d / 2 + 2.2, 0]} material={mats.foam} receiveShadow>
            <boxGeometry args={[s - 8, 2, s - 8]} />
          </mesh>
          <mesh position={[0, -d / 2 + 4, 0]} material={mats.felt} receiveShadow>
            <boxGeometry args={[s - 12, 1.6, s - 12]} />
          </mesh>
        </group>
      )}
    </group>
  );
}

function Cassette({
  mats,
  isolated,
  explode,
}: {
  mats: StudioMats;
  isolated: PartId | null;
  explode: number;
}) {
  const open = useSovereign((s) => s.open);
  const liftRef = useRef<THREE.Group>(null);
  const tiltRef = useRef<THREE.Group>(null);
  const chessSel = useSelect("chess");
  const cassSel = useSelect("cassette");

  useFrame(() => {
    if (liftRef.current) liftRef.current.position.y = liftFromOpen(open);
    if (tiltRef.current) tiltRef.current.rotation.x = tiltFromOpen(open);
  });

  const hingeLocalZ = -D.cassette / 2 + 12;
  const originY = BODY_TOP - 2 + explode * 92;
  const showCass = vis(isolated, "cassette") || vis(isolated, "chess");

  if (!showCass) return null;

  return (
    <group position={[0, originY, 0]}>
      <group ref={liftRef}>
        <group position={[0, 0, hingeLocalZ]}>
          <group ref={tiltRef}>
            <group position={[0, 0, -hingeLocalZ]}>
              {vis(isolated, "cassette") && (
                <group {...cassSel}>
                  <mesh position={[0, -8.5, 0]} material={mats.alum} castShadow>
                    <boxGeometry args={[D.cassette - 10, 3, D.cassette - 10]} />
                  </mesh>
                  <mesh position={[0, -11.2, 0]} material={mats.copper} castShadow>
                    <boxGeometry args={[D.cassette - 16, 0.7, D.cassette - 16]} />
                  </mesh>
                  <mesh position={[0, -4, 0]} material={mats.maple} castShadow receiveShadow>
                    <boxGeometry args={[D.field, 6, D.field]} />
                  </mesh>
                  <Frame mats={mats} />
                </group>
              )}
              {vis(isolated, "chess") && <ChessField mats={mats} sel={chessSel} />}
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

function Frame({ mats }: { mats: StudioMats }) {
  const fw = 12;
  const h = 9;
  const c = D.cassette;
  const y = -1;
  return (
    <group>
      <RoundedBox args={[c, h, fw]} radius={1.2} smoothness={3} position={[0, y, -(c / 2 - fw / 2)]} material={mats.walnut} castShadow />
      <RoundedBox args={[c, h, fw]} radius={1.2} smoothness={3} position={[0, y, c / 2 - fw / 2]} material={mats.walnut} castShadow />
      <RoundedBox args={[fw, h, c - 2 * fw]} radius={1.2} smoothness={3} position={[-(c / 2 - fw / 2), y, 0]} material={mats.walnut} castShadow />
      <RoundedBox args={[fw, h, c - 2 * fw]} radius={1.2} smoothness={3} position={[c / 2 - fw / 2, y, 0]} material={mats.walnut} castShadow />
    </group>
  );
}

function ChessField({
  mats,
  sel,
}: {
  mats: StudioMats;
  sel: ReturnType<typeof useSelect>;
}) {
  const dark = useMemo(() => {
    const m = new THREE.InstancedMesh(new THREE.BoxGeometry(D.square - 0.4, 2, D.square - 0.4), mats.walnut, 32);
    m.castShadow = true;
    m.receiveShadow = true;
    const dummy = new THREE.Object3D();
    let i = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if ((r + c) % 2 === 0) continue;
        dummy.position.set((c - 3.5) * D.square, 0, (r - 3.5) * D.square);
        dummy.updateMatrix();
        m.setMatrixAt(i++, dummy.matrix);
      }
    }
    return m;
  }, [mats.walnut]);

  const light = useMemo(() => {
    const m = new THREE.InstancedMesh(new THREE.BoxGeometry(D.square - 0.4, 2, D.square - 0.4), mats.maple, 32);
    m.castShadow = true;
    m.receiveShadow = true;
    const dummy = new THREE.Object3D();
    let i = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if ((r + c) % 2 === 1) continue;
        dummy.position.set((c - 3.5) * D.square, 0, (r - 3.5) * D.square);
        dummy.updateMatrix();
        m.setMatrixAt(i++, dummy.matrix);
      }
    }
    return m;
  }, [mats.maple]);

  return (
    <group {...sel}>
      <primitive object={dark} />
      <primitive object={light} />
    </group>
  );
}

function Hinges({
  mats,
  isolated,
  explode,
}: {
  mats: StudioMats;
  isolated: PartId | null;
  explode: number;
}) {
  const sel = useSelect("hinge");
  const open = useSovereign((s) => s.open);
  const coil = useMemo(() => {
    const curve = new HelixCurve(15.5, 44, 10);
    return new THREE.TubeGeometry(curve, 180, 1.55, 8, false);
  }, []);
  if (!vis(isolated, "hinge")) return null;
  const y = BODY_TOP - 22;
  const spread = explode * 70;
  return (
    <group {...sel}>
      <Hinge side={-1} mats={mats} coil={coil} y={y} x={-HINGE_X - spread} open={open} />
      <Hinge side={1} mats={mats} coil={coil} y={y} x={HINGE_X + spread} open={open} />
    </group>
  );
}

function Hinge({
  side,
  mats,
  coil,
  y,
  x,
  open,
}: {
  side: -1 | 1;
  mats: StudioMats;
  coil: THREE.TubeGeometry;
  y: number;
  x: number;
  open: number;
}) {
  const leaf = tiltFromOpen(open);
  return (
    <group position={[x, y, HINGE_Z]}>
      {/* fixed leaf into body */}
      <mesh position={[0, -8, 18]} material={mats.ss} castShadow>
        <boxGeometry args={[48, 8, 36]} />
      </mesh>
      {/* barrel */}
      <mesh rotation={[0, 0, Math.PI / 2]} material={mats.ss} castShadow>
        <cylinderGeometry args={[11, 11, 52, 24]} />
      </mesh>
      {/* visible torsion coil */}
      <mesh rotation={[0, open * 0.8, Math.PI / 2]} geometry={coil} material={mats.coil} castShadow />
      {/* moving leaf — follows cassette tilt */}
      <group rotation={[leaf, 0, 0]}>
        <mesh position={[0, 6, -22]} material={mats.ss} castShadow>
          <boxGeometry args={[42, 7, 44]} />
        </mesh>
        <mesh position={[side * 22, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.ss} castShadow>
          <cylinderGeometry args={[13, 13, 8, 20]} />
        </mesh>
      </group>
      {/* mount bosses */}
      <mesh position={[-16, -14, 22]} material={mats.ss}>
        <cylinderGeometry args={[3.2, 3.2, 6, 12]} />
      </mesh>
      <mesh position={[16, -14, 22]} material={mats.ss}>
        <cylinderGeometry args={[3.2, 3.2, 6, 12]} />
      </mesh>
    </group>
  );
}

function Latch({
  mats,
  isolated,
  explode,
}: {
  mats: StudioMats;
  isolated: PartId | null;
  explode: number;
}) {
  const sel = useSelect("latch");
  if (!vis(isolated, "latch")) return null;
  const z = D.body / 2 - 22;
  const y = BASE_TOP + 18 - explode * 20;
  return (
    <group position={[0, y, z + explode * 40]} {...sel}>
      <mesh position={[-168, 8, 0]} material={mats.ss} castShadow>
        <boxGeometry args={[8, 16, 8]} />
      </mesh>
      <mesh position={[168, 8, 0]} material={mats.ss} castShadow>
        <boxGeometry args={[8, 16, 8]} />
      </mesh>
      <mesh position={[0, 4, 0]} material={mats.ss} castShadow>
        <boxGeometry args={[52, 10, 12]} />
      </mesh>
      <mesh position={[0, -16, 0]} material={mats.black} castShadow>
        <boxGeometry args={[28, 38, 16]} />
      </mesh>
    </group>
  );
}

function Electronics({
  mats,
  isolated,
  explode,
}: {
  mats: StudioMats;
  isolated: PartId | null;
  explode: number;
}) {
  const sel = useSelect("electronics");
  if (!vis(isolated, "electronics")) return null;
  const y = BASE_TOP + 14 + explode * 24;
  const z = 110;
  return (
    <group position={[0, y, z]} {...sel}>
      <mesh position={[70, 0, 0]} material={mats.black} castShadow>
        <boxGeometry args={[52, 2, 36]} />
      </mesh>
      <mesh position={[0, 2, 40]} material={mats.black} castShadow>
        <boxGeometry args={[40, 3, 30]} />
      </mesh>
      <mesh position={[-70, 4, 0]} material={mats.black} castShadow>
        <cylinderGeometry args={[12, 12, 7, 24]} />
      </mesh>
      <mesh position={[0, 8, 70]} material={mats.copper}>
        <sphereGeometry args={[2.2, 12, 12]} />
      </mesh>
    </group>
  );
}

export function MotionDriver() {
  const play = useSovereign((s) => s.play);
  const open = useSovereign((s) => s.open);
  const setOpen = useSovereign((s) => s.setOpen);
  const setPlay = useSovereign((s) => s.setPlay);

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.1);
    if (play === "opening") {
      const n = Math.min(1, open + d / 3.8);
      setOpen(n);
      if (n >= 1) setPlay("idle");
    } else if (play === "closing") {
      const n = Math.max(0, open - d / 3.2);
      setOpen(n);
      if (n <= 0) setPlay("idle");
    }
  });
  return null;
}
