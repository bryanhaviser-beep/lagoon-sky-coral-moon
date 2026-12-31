import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  CAMERAS,
  PARTS,
  useSovereign,
  type PartId,
} from "@/lib/sovereign";
import { cn } from "@/lib/utils";
import {
  Box,
  Layers,
  Play,
  RotateCcw,
  Scan,
  Square,
} from "lucide-react";
import { usePostHog } from "@posthog/react";

export function StudioHud() {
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

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] md:p-6">
      <header className="flex items-start justify-between gap-4">
        <div className="pointer-events-auto max-w-[16rem] rounded-xl bg-elevated/80 px-4 py-3 shadow-[var(--shadow-border)] backdrop-blur-sm">
          <p className="font-display text-xs tracking-[0.28em] text-muted uppercase">
            Engineering studio
          </p>
          <h1 className="font-display text-2xl leading-tight tracking-tight text-fg md:text-3xl">
            The Sovereign
          </h1>
          <p className="mt-1 text-xs text-muted">
            PRO 55 · cassette lift · 105°
          </p>
          <a
            href="/c4d-generator.py"
            download
            onClick={() => posthog.capture("generator_downloaded")}
            className="mt-2 inline-block text-[11px] text-accent underline-offset-2 hover:underline"
          >
            Download Cinema 4D generator
          </a>
        </div>
        <div className="pointer-events-auto hidden max-w-xs rounded-xl bg-elevated/80 px-3 py-2 shadow-[var(--shadow-border)] backdrop-blur-sm md:block">
          <p className="text-[11px] tracking-wide text-muted uppercase">Sequence</p>
          <p className="mt-1 text-sm text-fg">
            Authenticate → latch releases → tray lifts 4.6 mm on guides → HG-JH210 coils unwind → cassette tilts to 105°.
          </p>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 items-stretch justify-between gap-3 pt-4">
        <aside className="pointer-events-auto hidden w-56 shrink-0 flex-col overflow-hidden rounded-xl bg-elevated/85 shadow-[var(--shadow-border)] backdrop-blur-sm md:flex">
          <div className="flex items-center justify-between px-3 py-2">
            <p className="text-[11px] tracking-wide text-muted uppercase">Assemblies</p>
            <button
              type="button"
              className="text-[11px] text-muted hover:text-fg"
              onClick={() => setIsolated(null)}
            >
              All
            </button>
          </div>
          <ul className="min-h-0 flex-1 overflow-auto px-1 pb-2">
            {PARTS.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => {
                    setIsolated(isolated === p.id ? null : (p.id as PartId));
                    if (isolated !== p.id) {
                      posthog.capture("assembly_isolated", { part_id: p.id });
                    }
                  }}
                  className={cn(
                    "flex w-full flex-col items-start rounded-lg px-3 py-2 text-left transition-colors duration-150",
                    isolated === p.id ? "bg-fg/10 text-fg" : "text-muted hover:bg-fg/6 hover:text-fg",
                  )}
                >
                  <span className="text-sm">{p.label}</span>
                  <span className="text-[11px] text-subtle-fg">{p.note}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <div className="pointer-events-none ml-auto hidden w-52 self-start rounded-xl bg-elevated/80 px-3 py-3 shadow-[var(--shadow-border)] backdrop-blur-sm md:block">
          {selectedMeta ? (
            <>
              <p className="text-[11px] tracking-wide text-muted uppercase">Selected</p>
              <p className="mt-1 font-display text-lg text-fg">{selectedMeta.label}</p>
              <p className="mt-1 text-xs text-muted">{selectedMeta.note}</p>
            </>
          ) : (
            <>
              <p className="text-[11px] tracking-wide text-muted uppercase">View</p>
              <p className="mt-1 text-sm text-fg">Drag to orbit. Scroll to frame. Tap a part to inspect.</p>
            </>
          )}
        </div>
      </div>

      <footer className="pointer-events-auto mt-3 rounded-xl bg-elevated/90 p-3 shadow-[var(--shadow-border)] backdrop-blur-sm md:p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="primary"
              aria-label={open > 0.95 ? "Close cassette" : "Open cassette"}
              onClick={() => {
                const next = open > 0.5 ? "closing" : "opening";
                setPlay(next);
                posthog.capture("cassette_playback_toggled", { direction: next });
              }}
            >
              {play === "opening" || play === "closing" ? (
                <Square className="size-4" />
              ) : (
                <Play className="size-4" />
              )}
            </Button>
            <Button
              size="icon"
              variant="outline"
              aria-label="Reset closed"
              onClick={() => {
                setPlay("idle");
                setOpen(0);
                setExplode(0);
                posthog.capture("studio_view_reset");
              }}
            >
              <RotateCcw className="size-4" />
            </Button>
            <Button
              size="icon"
              variant={cutaway ? "primary" : "outline"}
              aria-label="Section cutaway"
              onClick={() => {
                toggleCutaway();
                posthog.capture("cutaway_toggled", { enabled: !cutaway });
              }}
            >
              <Scan className="size-4" />
            </Button>
            <Button
              size="icon"
              variant={autoRotate ? "primary" : "outline"}
              aria-label="Auto rotate"
              onClick={() => {
                toggleAutoRotate();
                posthog.capture("auto_rotate_toggled", { enabled: !autoRotate });
              }}
            >
              <Box className="size-4" />
            </Button>
          </div>

          <div className="grid min-w-0 flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
            <label className="flex flex-col gap-1">
              <span className="flex justify-between text-[11px] tracking-wide text-muted uppercase">
                Cassette
                <span className="tabular-nums text-fg">{Math.round(open * 105)}°</span>
              </span>
              <Slider
                min={0}
                max={1}
                step={0.01}
                value={[open]}
                onValueChange={(v) => {
                  setPlay("idle");
                  setOpen(v[0] ?? 0);
                }}
                onValueCommit={(v) =>
                  posthog.capture("cassette_angle_adjusted", {
                    angle_degrees: Math.round((v[0] ?? 0) * 105),
                  })
                }
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="flex justify-between text-[11px] tracking-wide text-muted uppercase">
                Explode
                <Layers className="size-3.5" />
              </span>
              <Slider
                min={0}
                max={1}
                step={0.01}
                value={[explode]}
                onValueChange={(v) => setExplode(v[0] ?? 0)}
                onValueCommit={(v) =>
                  posthog.capture("explode_view_adjusted", {
                    explode_percent: Math.round((v[0] ?? 0) * 100),
                  })
                }
              />
            </label>
          </div>

          <div className="flex flex-wrap gap-1">
            {CAMERAS.map((c) => (
              <Button
                key={c.id}
                size="sm"
                variant={camera === c.id ? "primary" : "ghost"}
                onClick={() => {
                  setCamera(c.id);
                  posthog.capture("camera_preset_selected", { camera_preset: c.id });
                }}
              >
                {c.label}
              </Button>
            ))}
          </div>
        </div>
        <p className="mt-2 hidden text-[11px] text-subtle-fg md:block">
          First the tray rises on four guides — like a cassette deck — then the rear coils drive the 105° tilt. Copper vault stays in the pyramid.
        </p>
      </footer>
    </div>
  );
}
