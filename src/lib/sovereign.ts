import { create } from "zustand";

/** Millimetres. 1 Three.js unit = 1 mm. Y-up. Front faces +Z. */
export const D = {
  marble: 720,
  marbleH: 20,
  t2: 660,
  t2h: 22,
  t3: 610,
  t3h: 20,
  t4: 560,
  t4h: 18,
  body: 520,
  bodyH: 52,
  cassette: 460,
  field: 440,
  square: 55,
  vault: 400,
  vaultD: 26,
  lift: 4.6,
  openDeg: 105,
} as const;

export const BASE_TOP =
  D.marbleH + D.t2h + D.t3h + D.t4h; /* 80 mm — walnut body sits here */
export const BODY_TOP = BASE_TOP + D.bodyH; /* 132 mm */
export const HINGE_Z = -D.body / 2 + 8; /* rear gallery */
export const HINGE_X = 190;

export type CameraPreset = "hero" | "open" | "top" | "rear" | "detail";
export type PartId =
  | "marble"
  | "pyramid"
  | "body"
  | "vault"
  | "felt"
  | "cassette"
  | "chess"
  | "hinge"
  | "latch"
  | "electronics";

export const PARTS: { id: PartId; label: string; note: string }[] = [
  { id: "marble", label: "Marble plinth", note: "720 mm Absolute-black ridge, 20 mm proud" },
  { id: "pyramid", label: "Walnut pyramid", note: "Three stepped tiers, 3 mm bevels" },
  { id: "body", label: "Walnut body", note: "520 × 520 × 52 mm cassette housing" },
  { id: "vault", label: "Copper Faraday", note: "400 × 400 × 26 mm C110 enclosure" },
  { id: "felt", label: "Felt lining", note: "Charcoal wool over foam" },
  { id: "cassette", label: "Chess cassette", note: "460 mm tray — lift then 105° tilt" },
  { id: "chess", label: "Playing field", note: "8 × 8 at 55 mm — 440 mm field" },
  { id: "hinge", label: "HG-JH210 hinges", note: "Twin lift-assist, visible torsion coils" },
  { id: "latch", label: "Latch & solenoid", note: "Mechanical retain, 12 V release" },
  { id: "electronics", label: "Auth bay", note: "RFID, fingerprint, status LED" },
];

export const CAMERAS: { id: CameraPreset; label: string }[] = [
  { id: "hero", label: "Hero" },
  { id: "open", label: "Open" },
  { id: "top", label: "Plan" },
  { id: "rear", label: "Hinge" },
  { id: "detail", label: "Macro" },
];

type Play = "idle" | "opening" | "closing";

interface SovereignState {
  open: number;
  explode: number;
  play: Play;
  camera: CameraPreset;
  isolated: PartId | null;
  selected: PartId | null;
  cutaway: boolean;
  autoRotate: boolean;
  setOpen: (n: number) => void;
  setExplode: (n: number) => void;
  setPlay: (p: Play) => void;
  setCamera: (c: CameraPreset) => void;
  setIsolated: (id: PartId | null) => void;
  setSelected: (id: PartId | null) => void;
  toggleCutaway: () => void;
  toggleAutoRotate: () => void;
}

export const useSovereign = create<SovereignState>((set) => ({
  open: 0,
  explode: 0,
  play: "idle",
  camera: "hero",
  isolated: null,
  selected: null,
  cutaway: false,
  autoRotate: false,
  setOpen: (open) => set({ open: Math.min(1, Math.max(0, open)) }),
  setExplode: (explode) => set({ explode: Math.min(1, Math.max(0, explode)) }),
  setPlay: (play) => set({ play }),
  setCamera: (camera) => set({ camera }),
  setIsolated: (isolated) => set({ isolated }),
  setSelected: (selected) => set({ selected }),
  toggleCutaway: () => set((s) => ({ cutaway: !s.cutaway })),
  toggleAutoRotate: () => set((s) => ({ autoRotate: !s.autoRotate })),
}));

export function liftFromOpen(open: number) {
  const t = smoothstep(0, 0.22, open);
  return t * D.lift;
}

export function tiltFromOpen(open: number) {
  const t = smoothstep(0.2, 1, open);
  return -t * (D.openDeg * Math.PI) / 180;
}

function smoothstep(a: number, b: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}
