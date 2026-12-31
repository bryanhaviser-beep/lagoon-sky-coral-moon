import { i as __toESM } from "../_runtime.mjs";
import { n as usePostHog, r as require_react } from "../_libs/@posthog/react+[...].mjs";
import { a as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { _ as TubeGeometry, a as useFrame, c as CanvasTexture, d as MeshPhysicalMaterial, f as MeshStandardMaterial, g as SRGBColorSpace, h as RepeatWrapping, i as Canvas, l as Curve, m as Plane, n as RoundedBox, o as useThree, p as Object3D, r as OrbitControls, s as BoxGeometry, t as ContactShadows, u as InstancedMesh, v as Vector3 } from "../_libs/@react-three/drei+[...].mjs";
import { a as Play, i as RotateCcw, n as Square, o as Layers, r as Scan, s as Box } from "../_libs/lucide-react.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { i as SliderTrack, n as SliderRange, r as SliderThumb, t as Slider$1 } from "../_libs/@radix-ui/react-slider+[...].mjs";
import { t as create } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BQYiL3Q0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[opacity,transform,background-color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40 active:scale-[0.98] select-none", {
	variants: {
		variant: {
			primary: "bg-accent text-accent-foreground hover:opacity-90",
			ghost: "bg-transparent text-fg hover:bg-fg/8",
			outline: "bg-transparent text-fg shadow-[var(--shadow-border)] hover:bg-fg/6",
			subtle: "bg-elevated text-fg hover:bg-subtle"
		},
		size: {
			sm: "h-9 px-3 text-sm rounded-md",
			md: "h-11 px-4 text-sm rounded-md",
			icon: "size-11 rounded-md"
		}
	},
	defaultVariants: {
		variant: "primary",
		size: "md"
	}
});
function Button({ className, variant, size, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		...props
	});
}
function Slider({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Slider$1, {
		className: cn("relative flex h-11 w-full touch-none items-center select-none", className),
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderTrack, {
			className: "relative h-1 w-full grow overflow-hidden rounded-full bg-fg/15",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderRange, { className: "absolute h-full bg-accent" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderThumb, { className: "block size-4 rounded-full bg-accent shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" })]
	});
}
/** Millimetres. 1 Three.js unit = 1 mm. Y-up. Front faces +Z. */
var D = {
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
	openDeg: 105
};
var BASE_TOP = D.marbleH + D.t2h + D.t3h + D.t4h;
var BODY_TOP = BASE_TOP + D.bodyH;
var HINGE_Z = -D.body / 2 + 8;
var PARTS = [
	{
		id: "marble",
		label: "Marble plinth",
		note: "720 mm Absolute-black ridge, 20 mm proud"
	},
	{
		id: "pyramid",
		label: "Walnut pyramid",
		note: "Three stepped tiers, 3 mm bevels"
	},
	{
		id: "body",
		label: "Walnut body",
		note: "520 × 520 × 52 mm cassette housing"
	},
	{
		id: "vault",
		label: "Copper Faraday",
		note: "400 × 400 × 26 mm C110 enclosure"
	},
	{
		id: "felt",
		label: "Felt lining",
		note: "Charcoal wool over foam"
	},
	{
		id: "cassette",
		label: "Chess cassette",
		note: "460 mm tray — lift then 105° tilt"
	},
	{
		id: "chess",
		label: "Playing field",
		note: "8 × 8 at 55 mm — 440 mm field"
	},
	{
		id: "hinge",
		label: "HG-JH210 hinges",
		note: "Twin lift-assist, visible torsion coils"
	},
	{
		id: "latch",
		label: "Latch & solenoid",
		note: "Mechanical retain, 12 V release"
	},
	{
		id: "electronics",
		label: "Auth bay",
		note: "RFID, fingerprint, status LED"
	}
];
var CAMERAS = [
	{
		id: "hero",
		label: "Hero"
	},
	{
		id: "open",
		label: "Open"
	},
	{
		id: "top",
		label: "Plan"
	},
	{
		id: "rear",
		label: "Hinge"
	},
	{
		id: "detail",
		label: "Macro"
	}
];
var useSovereign = create((set) => ({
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
	toggleAutoRotate: () => set((s) => ({ autoRotate: !s.autoRotate }))
}));
function liftFromOpen(open) {
	return smoothstep(0, .22, open) * D.lift;
}
function tiltFromOpen(open) {
	return -smoothstep(.2, 1, open) * (D.openDeg * Math.PI) / 180;
}
function smoothstep(a, b, x) {
	const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
	return t * t * (3 - 2 * t);
}
function StudioHud() {
	const posthog = usePostHog();
	const open = useSovereign((s) => s.open);
	const explode = useSovereign((s) => s.explode);
	const play = useSovereign((s) => s.play);
	const camera = useSovereign((s) => s.camera);
	const isolated = useSovereign((s) => s.isolated);
	const selected = useSovereign((s) => s.selected);
	const cutaway = useSovereign((s) => s.cutaway);
	const autoRotate = useSovereign((s) => s.autoRotate);
	const setOpen = useSovereign((s) => s.setOpen);
	const setExplode = useSovereign((s) => s.setExplode);
	const setPlay = useSovereign((s) => s.setPlay);
	const setCamera = useSovereign((s) => s.setCamera);
	const setIsolated = useSovereign((s) => s.setIsolated);
	const toggleCutaway = useSovereign((s) => s.toggleCutaway);
	const toggleAutoRotate = useSovereign((s) => s.toggleAutoRotate);
	const selectedMeta = PARTS.find((p) => p.id === (selected ?? isolated));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] md:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-start justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-auto max-w-[16rem] rounded-xl bg-elevated/80 px-4 py-3 shadow-[var(--shadow-border)] backdrop-blur-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-xs tracking-[0.28em] text-muted uppercase",
							children: "Engineering studio"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-2xl leading-tight tracking-tight text-fg md:text-3xl",
							children: "The Sovereign"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted",
							children: "PRO 55 · cassette lift · 105°"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/c4d-generator.py",
							download: true,
							onClick: () => posthog.capture("generator_downloaded"),
							className: "mt-2 inline-block text-[11px] text-accent underline-offset-2 hover:underline",
							children: "Download Cinema 4D generator"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-auto hidden max-w-xs rounded-xl bg-elevated/80 px-3 py-2 shadow-[var(--shadow-border)] backdrop-blur-sm md:block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] tracking-wide text-muted uppercase",
						children: "Sequence"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-fg",
						children: "Authenticate → latch releases → tray lifts 4.6 mm on guides → HG-JH210 coils unwind → cassette tilts to 105°."
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-0 flex-1 items-stretch justify-between gap-3 pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "pointer-events-auto hidden w-56 shrink-0 flex-col overflow-hidden rounded-xl bg-elevated/85 shadow-[var(--shadow-border)] backdrop-blur-sm md:flex",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between px-3 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] tracking-wide text-muted uppercase",
							children: "Assemblies"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-[11px] text-muted hover:text-fg",
							onClick: () => setIsolated(null),
							children: "All"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "min-h-0 flex-1 overflow-auto px-1 pb-2",
						children: PARTS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setIsolated(isolated === p.id ? null : p.id);
								if (isolated !== p.id) posthog.capture("assembly_isolated", { part_id: p.id });
							},
							className: cn("flex w-full flex-col items-start rounded-lg px-3 py-2 text-left transition-colors duration-150", isolated === p.id ? "bg-fg/10 text-fg" : "text-muted hover:bg-fg/6 hover:text-fg"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm",
								children: p.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-subtle-fg",
								children: p.note
							})]
						}) }, p.id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pointer-events-none ml-auto hidden w-52 self-start rounded-xl bg-elevated/80 px-3 py-3 shadow-[var(--shadow-border)] backdrop-blur-sm md:block",
					children: selectedMeta ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] tracking-wide text-muted uppercase",
							children: "Selected"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-display text-lg text-fg",
							children: selectedMeta.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted",
							children: selectedMeta.note
						})
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] tracking-wide text-muted uppercase",
						children: "View"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-fg",
						children: "Drag to orbit. Scroll to frame. Tap a part to inspect."
					})] })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "pointer-events-auto mt-3 rounded-xl bg-elevated/90 p-3 shadow-[var(--shadow-border)] backdrop-blur-sm md:p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 md:flex-row md:items-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "primary",
									"aria-label": open > .95 ? "Close cassette" : "Open cassette",
									onClick: () => {
										const next = open > .5 ? "closing" : "opening";
										setPlay(next);
										posthog.capture("cassette_playback_toggled", { direction: next });
									},
									children: play === "opening" || play === "closing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "outline",
									"aria-label": "Reset closed",
									onClick: () => {
										setPlay("idle");
										setOpen(0);
										setExplode(0);
										posthog.capture("studio_view_reset");
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: cutaway ? "primary" : "outline",
									"aria-label": "Section cutaway",
									onClick: () => {
										toggleCutaway();
										posthog.capture("cutaway_toggled", { enabled: !cutaway });
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scan, { className: "size-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: autoRotate ? "primary" : "outline",
									"aria-label": "Auto rotate",
									onClick: () => {
										toggleAutoRotate();
										posthog.capture("auto_rotate_toggled", { enabled: !autoRotate });
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { className: "size-4" })
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid min-w-0 flex-1 grid-cols-1 gap-2 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex flex-col gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex justify-between text-[11px] tracking-wide text-muted uppercase",
									children: ["Cassette", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "tabular-nums text-fg",
										children: [Math.round(open * 105), "°"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
									min: 0,
									max: 1,
									step: .01,
									value: [open],
									onValueChange: (v) => {
										setPlay("idle");
										setOpen(v[0] ?? 0);
									},
									onValueCommit: (v) => posthog.capture("cassette_angle_adjusted", { angle_degrees: Math.round((v[0] ?? 0) * 105) })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex flex-col gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex justify-between text-[11px] tracking-wide text-muted uppercase",
									children: ["Explode", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "size-3.5" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
									min: 0,
									max: 1,
									step: .01,
									value: [explode],
									onValueChange: (v) => setExplode(v[0] ?? 0),
									onValueCommit: (v) => posthog.capture("explode_view_adjusted", { explode_percent: Math.round((v[0] ?? 0) * 100) })
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1",
							children: CAMERAS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: camera === c.id ? "primary" : "ghost",
								onClick: () => {
									setCamera(c.id);
									posthog.capture("camera_preset_selected", { camera_preset: c.id });
								},
								children: c.label
							}, c.id))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 hidden text-[11px] text-subtle-fg md:block",
					children: "First the tray rises on four guides — like a cassette deck — then the rear coils drive the 105° tilt. Copper vault stays in the pyramid."
				})]
			})
		]
	});
}
var HelixCurve = class extends Curve {
	radius;
	height;
	turns;
	constructor(radius = 16, height = 42, turns = 9) {
		super();
		this.radius = radius;
		this.height = height;
		this.turns = turns;
	}
	getPoint(t, optionalTarget = new Vector3()) {
		const angle = t * this.turns * Math.PI * 2;
		return optionalTarget.set(Math.cos(angle) * this.radius, (t - .5) * this.height, Math.sin(angle) * this.radius);
	}
};
function woodCanvas(dark) {
	const w = 1024;
	const c = document.createElement("canvas");
	c.width = c.height = w;
	const ctx = c.getContext("2d");
	const base = dark ? "#3b2414" : "#c9ae7e";
	const a = dark ? "#2a180c" : "#b3925e";
	const b = dark ? "#5a3820" : "#e0c89a";
	ctx.fillStyle = base;
	ctx.fillRect(0, 0, w, w);
	for (let i = 0; i < 90; i++) {
		ctx.strokeStyle = i % 2 ? a : b;
		ctx.globalAlpha = .12 + Math.random() * .22;
		ctx.lineWidth = .8 + Math.random() * 2.8;
		const x = i / 90 * w;
		ctx.beginPath();
		ctx.moveTo(x, 0);
		for (let y = 0; y <= w; y += 12) ctx.lineTo(x + Math.sin(y * .035 + i * .4) * 7, y);
		ctx.stroke();
	}
	ctx.globalAlpha = 1;
	const tex = new CanvasTexture(c);
	tex.wrapS = tex.wrapT = RepeatWrapping;
	tex.anisotropy = 8;
	tex.colorSpace = SRGBColorSpace;
	tex.repeat.set(2, 2);
	return tex;
}
function marbleCanvas() {
	const w = 1024;
	const c = document.createElement("canvas");
	c.width = c.height = w;
	const ctx = c.getContext("2d");
	ctx.fillStyle = "#1a1a1c";
	ctx.fillRect(0, 0, w, w);
	for (let i = 0; i < 40; i++) {
		ctx.strokeStyle = `rgba(80,80,86,${.08 + Math.random() * .18})`;
		ctx.lineWidth = .6 + Math.random() * 2;
		ctx.beginPath();
		let x = Math.random() * w;
		let y = 0;
		ctx.moveTo(x, y);
		while (y < w) {
			x += Math.sin(y * .02 + i) * 8;
			y += 10;
			ctx.lineTo(x, y);
		}
		ctx.stroke();
	}
	for (let i = 0; i < 18; i++) {
		ctx.strokeStyle = `rgba(200,200,205,${.04 + Math.random() * .08})`;
		ctx.lineWidth = .4;
		ctx.beginPath();
		ctx.moveTo(Math.random() * w, 0);
		ctx.bezierCurveTo(Math.random() * w, w * .3, Math.random() * w, w * .7, Math.random() * w, w);
		ctx.stroke();
	}
	const tex = new CanvasTexture(c);
	tex.wrapS = tex.wrapT = RepeatWrapping;
	tex.anisotropy = 8;
	tex.colorSpace = SRGBColorSpace;
	return tex;
}
function useStudioMaterials() {
	return (0, import_react.useMemo)(() => {
		const walnutMap = woodCanvas(true);
		const mapleMap = woodCanvas(false);
		const marbleMap = marbleCanvas();
		return {
			walnut: new MeshStandardMaterial({
				map: walnutMap,
				color: "#6b4424",
				roughness: .42,
				metalness: .02
			}),
			maple: new MeshStandardMaterial({
				map: mapleMap,
				color: "#e8d3a8",
				roughness: .48,
				metalness: .02
			}),
			marble: new MeshPhysicalMaterial({
				map: marbleMap,
				color: "#2a2a2e",
				roughness: .22,
				metalness: .08,
				clearcoat: .55,
				clearcoatRoughness: .2
			}),
			copper: new MeshStandardMaterial({
				color: "#b87333",
				roughness: .28,
				metalness: 1
			}),
			alum: new MeshStandardMaterial({
				color: "#c5c8cc",
				roughness: .24,
				metalness: .9
			}),
			ss: new MeshStandardMaterial({
				color: "#9aa0a6",
				roughness: .32,
				metalness: 1
			}),
			felt: new MeshStandardMaterial({
				color: "#1a1614",
				roughness: .92,
				metalness: 0
			}),
			foam: new MeshStandardMaterial({
				color: "#2a2824",
				roughness: .86,
				metalness: 0
			}),
			black: new MeshStandardMaterial({
				color: "#111111",
				roughness: .55,
				metalness: .2
			}),
			coil: new MeshStandardMaterial({
				color: "#c4a574",
				roughness: .35,
				metalness: .85
			})
		};
	}, []);
}
function vis(isolated, id) {
	return isolated === null || isolated === id;
}
function useSelect(id) {
	const setSelected = useSovereign((s) => s.setSelected);
	const posthog = usePostHog();
	return { onClick: (e) => {
		e.stopPropagation();
		setSelected(id);
		if (e.delta <= 2) posthog.capture("part_inspected", { part_id: id });
	} };
}
function SovereignModel() {
	const mats = useStudioMaterials();
	const isolated = useSovereign((s) => s.isolated);
	const explode = useSovereign((s) => s.explode);
	const cutaway = useSovereign((s) => s.cutaway);
	const clip = (0, import_react.useMemo)(() => {
		return new Plane(new Vector3(-1, 0, 0), 0);
	}, []);
	(0, import_react.useMemo)(() => {
		for (const m of Object.values(mats)) {
			m.clippingPlanes = [clip];
			m.clipShadows = true;
		}
	}, [mats, clip]);
	useFrame(() => {
		clip.constant = cutaway ? 0 : -1e4;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pyramid, {
			mats,
			isolated,
			explode
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WalnutBody, {
			mats,
			isolated,
			explode
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vault, {
			mats,
			isolated,
			explode
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cassette, {
			mats,
			isolated,
			explode
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hinges, {
			mats,
			isolated,
			explode
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Latch, {
			mats,
			isolated,
			explode
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Electronics, {
			mats,
			isolated,
			explode
		})
	] });
}
function Pyramid({ mats, isolated, explode }) {
	const marbleSel = useSelect("marble");
	const pyrSel = useSelect("pyramid");
	const y1 = D.marbleH / 2;
	const y2 = D.marbleH + D.t2h / 2;
	const y3 = D.marbleH + D.t2h + D.t3h / 2;
	const y4 = D.marbleH + D.t2h + D.t3h + D.t4h / 2;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [vis(isolated, "marble") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
		args: [
			D.marble,
			D.marbleH,
			D.marble
		],
		radius: 2.2,
		smoothness: 4,
		position: [
			0,
			y1 - explode * 28,
			0
		],
		castShadow: true,
		receiveShadow: true,
		material: mats.marble,
		...marbleSel
	}), vis(isolated, "pyramid") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
			args: [
				D.t2,
				D.t2h,
				D.t2
			],
			radius: 3,
			smoothness: 4,
			position: [
				0,
				y2 - explode * 14,
				0
			],
			castShadow: true,
			receiveShadow: true,
			material: mats.walnut,
			...pyrSel
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
			args: [
				D.t3,
				D.t3h,
				D.t3
			],
			radius: 3,
			smoothness: 4,
			position: [
				0,
				y3 - explode * 6,
				0
			],
			castShadow: true,
			receiveShadow: true,
			material: mats.walnut,
			...pyrSel
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
			args: [
				D.t4,
				D.t4h,
				D.t4
			],
			radius: 2.6,
			smoothness: 4,
			position: [
				0,
				y4,
				0
			],
			castShadow: true,
			receiveShadow: true,
			material: mats.walnut,
			...pyrSel
		})
	] })] });
}
function WalnutBody({ mats, isolated, explode }) {
	const sel = useSelect("body");
	if (!vis(isolated, "body")) return null;
	const y = BASE_TOP + D.bodyH / 2 + explode * 36;
	const w = D.body;
	const h = D.bodyH;
	const rail = 28;
	const lip = 10;
	const lipH = 6;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			0,
			y,
			0
		],
		...sel,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
				args: [
					w,
					h,
					rail
				],
				radius: 2,
				smoothness: 3,
				position: [
					0,
					0,
					w / 2 - rail / 2
				],
				castShadow: true,
				receiveShadow: true,
				material: mats.walnut
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
				args: [
					w,
					h,
					rail
				],
				radius: 2,
				smoothness: 3,
				position: [
					0,
					0,
					-(w / 2 - rail / 2)
				],
				castShadow: true,
				receiveShadow: true,
				material: mats.walnut
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
				args: [
					rail,
					h,
					w - 56
				],
				radius: 2,
				smoothness: 3,
				position: [
					-(w / 2 - rail / 2),
					0,
					0
				],
				castShadow: true,
				receiveShadow: true,
				material: mats.walnut
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
				args: [
					rail,
					h,
					w - 56
				],
				radius: 2,
				smoothness: 3,
				position: [
					w / 2 - rail / 2,
					0,
					0
				],
				castShadow: true,
				receiveShadow: true,
				material: mats.walnut
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
				args: [
					w,
					lipH,
					lip
				],
				radius: 1.2,
				smoothness: 3,
				position: [
					0,
					h / 2 - lipH / 2,
					w / 2 - lip / 2
				],
				material: mats.walnut,
				castShadow: true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
				args: [
					w,
					lipH,
					lip
				],
				radius: 1.2,
				smoothness: 3,
				position: [
					0,
					h / 2 - lipH / 2,
					-(w / 2 - lip / 2)
				],
				material: mats.walnut,
				castShadow: true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
				args: [
					lip,
					lipH,
					w - 20
				],
				radius: 1.2,
				smoothness: 3,
				position: [
					-(w / 2 - lip / 2),
					h / 2 - lipH / 2,
					0
				],
				material: mats.walnut,
				castShadow: true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
				args: [
					lip,
					lipH,
					w - 20
				],
				radius: 1.2,
				smoothness: 3,
				position: [
					w / 2 - lip / 2,
					h / 2 - lipH / 2,
					0
				],
				material: mats.walnut,
				castShadow: true
			})
		]
	});
}
function Vault({ mats, isolated, explode }) {
	const vSel = useSelect("vault");
	const fSel = useSelect("felt");
	const y = BASE_TOP + 6 + D.vaultD / 2 + explode * 18;
	const t = .9;
	const s = D.vault;
	const d = D.vaultD;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [vis(isolated, "vault") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			0,
			y,
			0
		],
		...vSel,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				position: [
					0,
					-d / 2,
					0
				],
				receiveShadow: true,
				material: mats.copper,
				castShadow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					s,
					t,
					s
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				position: [
					0,
					0,
					s / 2
				],
				material: mats.copper,
				castShadow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					s,
					d,
					t
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				position: [
					0,
					0,
					-s / 2
				],
				material: mats.copper,
				castShadow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					s,
					d,
					t
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				position: [
					-s / 2,
					0,
					0
				],
				material: mats.copper,
				castShadow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					t,
					d,
					s
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				position: [
					s / 2,
					0,
					0
				],
				material: mats.copper,
				castShadow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					t,
					d,
					s
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				position: [
					0,
					d / 2 + .8,
					0
				],
				material: mats.copper,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					s - 6,
					1.6,
					s - 6
				] })
			})
		]
	}), vis(isolated, "felt") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			0,
			y,
			0
		],
		...fSel,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
			position: [
				0,
				-d / 2 + 2.2,
				0
			],
			material: mats.foam,
			receiveShadow: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				s - 8,
				2,
				s - 8
			] })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
			position: [
				0,
				-d / 2 + 4,
				0
			],
			material: mats.felt,
			receiveShadow: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				s - 12,
				1.6,
				s - 12
			] })
		})]
	})] });
}
function Cassette({ mats, isolated, explode }) {
	const open = useSovereign((s) => s.open);
	const liftRef = (0, import_react.useRef)(null);
	const tiltRef = (0, import_react.useRef)(null);
	const chessSel = useSelect("chess");
	const cassSel = useSelect("cassette");
	useFrame(() => {
		if (liftRef.current) liftRef.current.position.y = liftFromOpen(open);
		if (tiltRef.current) tiltRef.current.rotation.x = tiltFromOpen(open);
	});
	const hingeLocalZ = -D.cassette / 2 + 12;
	const originY = BODY_TOP - 2 + explode * 92;
	if (!(vis(isolated, "cassette") || vis(isolated, "chess"))) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
		position: [
			0,
			originY,
			0
		],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
			ref: liftRef,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
				position: [
					0,
					0,
					hingeLocalZ
				],
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
					ref: tiltRef,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
						position: [
							0,
							0,
							-hingeLocalZ
						],
						children: [vis(isolated, "cassette") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
							...cassSel,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
									position: [
										0,
										-8.5,
										0
									],
									material: mats.alum,
									castShadow: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
										D.cassette - 10,
										3,
										D.cassette - 10
									] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
									position: [
										0,
										-11.2,
										0
									],
									material: mats.copper,
									castShadow: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
										D.cassette - 16,
										.7,
										D.cassette - 16
									] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
									position: [
										0,
										-4,
										0
									],
									material: mats.maple,
									castShadow: true,
									receiveShadow: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
										D.field,
										6,
										D.field
									] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, { mats })
							]
						}), vis(isolated, "chess") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChessField, {
							mats,
							sel: chessSel
						})]
					})
				})
			})
		})
	});
}
function Frame({ mats }) {
	const fw = 12;
	const h = 9;
	const c = D.cassette;
	const y = -1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
			args: [
				c,
				h,
				fw
			],
			radius: 1.2,
			smoothness: 3,
			position: [
				0,
				y,
				-(c / 2 - fw / 2)
			],
			material: mats.walnut,
			castShadow: true
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
			args: [
				c,
				h,
				fw
			],
			radius: 1.2,
			smoothness: 3,
			position: [
				0,
				y,
				c / 2 - fw / 2
			],
			material: mats.walnut,
			castShadow: true
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
			args: [
				fw,
				h,
				c - 24
			],
			radius: 1.2,
			smoothness: 3,
			position: [
				-(c / 2 - fw / 2),
				y,
				0
			],
			material: mats.walnut,
			castShadow: true
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
			args: [
				fw,
				h,
				c - 24
			],
			radius: 1.2,
			smoothness: 3,
			position: [
				c / 2 - fw / 2,
				y,
				0
			],
			material: mats.walnut,
			castShadow: true
		})
	] });
}
function ChessField({ mats, sel }) {
	const dark = (0, import_react.useMemo)(() => {
		const m = new InstancedMesh(new BoxGeometry(D.square - .4, 2, D.square - .4), mats.walnut, 32);
		m.castShadow = true;
		m.receiveShadow = true;
		const dummy = new Object3D();
		let i = 0;
		for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
			if ((r + c) % 2 === 0) continue;
			dummy.position.set((c - 3.5) * D.square, 0, (r - 3.5) * D.square);
			dummy.updateMatrix();
			m.setMatrixAt(i++, dummy.matrix);
		}
		return m;
	}, [mats.walnut]);
	const light = (0, import_react.useMemo)(() => {
		const m = new InstancedMesh(new BoxGeometry(D.square - .4, 2, D.square - .4), mats.maple, 32);
		m.castShadow = true;
		m.receiveShadow = true;
		const dummy = new Object3D();
		let i = 0;
		for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
			if ((r + c) % 2 === 1) continue;
			dummy.position.set((c - 3.5) * D.square, 0, (r - 3.5) * D.square);
			dummy.updateMatrix();
			m.setMatrixAt(i++, dummy.matrix);
		}
		return m;
	}, [mats.maple]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		...sel,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("primitive", { object: dark }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("primitive", { object: light })]
	});
}
function Hinges({ mats, isolated, explode }) {
	const sel = useSelect("hinge");
	const open = useSovereign((s) => s.open);
	const coil = (0, import_react.useMemo)(() => {
		const curve = new HelixCurve(15.5, 44, 10);
		return new TubeGeometry(curve, 180, 1.55, 8, false);
	}, []);
	if (!vis(isolated, "hinge")) return null;
	const y = BODY_TOP - 22;
	const spread = explode * 70;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		...sel,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hinge, {
			side: -1,
			mats,
			coil,
			y,
			x: -190 - spread,
			open
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hinge, {
			side: 1,
			mats,
			coil,
			y,
			x: 190 + spread,
			open
		})]
	});
}
function Hinge({ side, mats, coil, y, x, open }) {
	const leaf = tiltFromOpen(open);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			x,
			y,
			HINGE_Z
		],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				position: [
					0,
					-8,
					18
				],
				material: mats.ss,
				castShadow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					48,
					8,
					36
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				rotation: [
					0,
					0,
					Math.PI / 2
				],
				material: mats.ss,
				castShadow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					11,
					11,
					52,
					24
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				rotation: [
					0,
					open * .8,
					Math.PI / 2
				],
				geometry: coil,
				material: mats.coil,
				castShadow: true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
				rotation: [
					leaf,
					0,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
					position: [
						0,
						6,
						-22
					],
					material: mats.ss,
					castShadow: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
						42,
						7,
						44
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
					position: [
						side * 22,
						0,
						0
					],
					rotation: [
						0,
						0,
						Math.PI / 2
					],
					material: mats.ss,
					castShadow: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
						13,
						13,
						8,
						20
					] })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				position: [
					-16,
					-14,
					22
				],
				material: mats.ss,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					3.2,
					3.2,
					6,
					12
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				position: [
					16,
					-14,
					22
				],
				material: mats.ss,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					3.2,
					3.2,
					6,
					12
				] })
			})
		]
	});
}
function Latch({ mats, isolated, explode }) {
	const sel = useSelect("latch");
	if (!vis(isolated, "latch")) return null;
	const z = D.body / 2 - 22;
	const y = BASE_TOP + 18 - explode * 20;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			0,
			y,
			z + explode * 40
		],
		...sel,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				position: [
					-168,
					8,
					0
				],
				material: mats.ss,
				castShadow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					8,
					16,
					8
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				position: [
					168,
					8,
					0
				],
				material: mats.ss,
				castShadow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					8,
					16,
					8
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				position: [
					0,
					4,
					0
				],
				material: mats.ss,
				castShadow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					52,
					10,
					12
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				position: [
					0,
					-16,
					0
				],
				material: mats.black,
				castShadow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					28,
					38,
					16
				] })
			})
		]
	});
}
function Electronics({ mats, isolated, explode }) {
	const sel = useSelect("electronics");
	if (!vis(isolated, "electronics")) return null;
	const y = BASE_TOP + 14 + explode * 24;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			0,
			y,
			110
		],
		...sel,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				position: [
					70,
					0,
					0
				],
				material: mats.black,
				castShadow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					52,
					2,
					36
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				position: [
					0,
					2,
					40
				],
				material: mats.black,
				castShadow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					40,
					3,
					30
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				position: [
					-70,
					4,
					0
				],
				material: mats.black,
				castShadow: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					12,
					12,
					7,
					24
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				position: [
					0,
					8,
					70
				],
				material: mats.copper,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
					2.2,
					12,
					12
				] })
			})
		]
	});
}
function MotionDriver() {
	const play = useSovereign((s) => s.play);
	const open = useSovereign((s) => s.open);
	const setOpen = useSovereign((s) => s.setOpen);
	const setPlay = useSovereign((s) => s.setPlay);
	useFrame((_, dt) => {
		const d = Math.min(dt, .1);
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
var POSES = {
	hero: {
		pos: [
			560,
			380,
			720
		],
		target: [
			0,
			90,
			0
		]
	},
	open: {
		pos: [
			420,
			300,
			780
		],
		target: [
			0,
			100,
			20
		]
	},
	top: {
		pos: [
			0,
			980,
			40
		],
		target: [
			0,
			80,
			0
		]
	},
	rear: {
		pos: [
			180,
			210,
			-640
		],
		target: [
			0,
			120,
			-180
		]
	},
	detail: {
		pos: [
			220,
			160,
			280
		],
		target: [
			0,
			120,
			-200
		]
	}
};
function CameraDirector() {
	const preset = useSovereign((s) => s.camera);
	const { camera } = useThree();
	const controls = useThree((s) => s.controls);
	const dest = (0, import_react.useRef)(new Vector3(...POSES.hero.pos));
	const look = (0, import_react.useRef)(new Vector3(...POSES.hero.target));
	(0, import_react.useEffect)(() => {
		const p = POSES[preset];
		dest.current.set(...p.pos);
		look.current.set(...p.target);
	}, [preset]);
	useFrame((_, dt) => {
		const k = 1 - Math.exp(-2.4 * Math.min(dt, .1));
		camera.position.lerp(dest.current, k);
		if (controls) {
			controls.target.lerp(look.current, k);
			controls.update();
		}
	});
	return null;
}
function Lights() {
	const key = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const l = key.current;
		if (!l) return;
		const cam = l.shadow.camera;
		cam.left = -520;
		cam.right = 520;
		cam.top = 520;
		cam.bottom = -520;
		cam.near = 10;
		cam.far = 1800;
		cam.updateProjectionMatrix();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ambientLight", {
			intensity: .28,
			color: "#cfc6b8"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hemisphereLight", { args: [
			"#e8e0d4",
			"#2a241c",
			.45
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
			ref: key,
			position: [
				420,
				720,
				380
			],
			intensity: 1.55,
			color: "#fff6ea",
			castShadow: true,
			"shadow-mapSize-width": 1024,
			"shadow-mapSize-height": 1024
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
			position: [
				-360,
				240,
				-280
			],
			intensity: .38,
			color: "#9bb0c8"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
			position: [
				0,
				200,
				500
			],
			intensity: .22,
			color: "#ffe8c8"
		})
	] });
}
function Studio() {
	const autoRotate = useSovereign((s) => s.autoRotate);
	const setSelected = useSovereign((s) => s.setSelected);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Canvas, {
		shadows: true,
		dpr: [1, 1.75],
		camera: {
			position: POSES.hero.pos,
			fov: 30,
			near: 2,
			far: 5e3
		},
		gl: {
			antialias: true,
			toneMapping: 4,
			localClippingEnabled: true
		},
		onPointerMissed: () => setSelected(null),
		style: { touchAction: "none" },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("color", {
				attach: "background",
				args: ["#141210"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("fog", {
				attach: "fog",
				args: [
					"#141210",
					1400,
					3400
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lights, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SovereignModel, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MotionDriver, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactShadows, {
				position: [
					0,
					.2,
					0
				],
				opacity: .42,
				scale: 1600,
				blur: 2.2,
				far: 280
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				rotation: [
					-Math.PI / 2,
					0,
					0
				],
				position: [
					0,
					-.2,
					0
				],
				receiveShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circleGeometry", { args: [2200, 48] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#121110",
					roughness: 1,
					metalness: 0
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraDirector, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrbitControls, {
				makeDefault: true,
				enableDamping: true,
				dampingFactor: .08,
				minDistance: 280,
				maxDistance: 1800,
				maxPolarAngle: Math.PI / 2.05,
				autoRotate,
				autoRotateSpeed: .45,
				target: [
					0,
					90,
					0
				]
			})
		]
	});
}
function Home() {
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setReady(true), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative h-dvh w-full overflow-hidden bg-bg text-fg",
		children: [ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Studio, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex h-full items-center justify-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-2xl tracking-tight",
				children: "The Sovereign"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudioHud, {})]
	});
}
//#endregion
export { Home as component };
