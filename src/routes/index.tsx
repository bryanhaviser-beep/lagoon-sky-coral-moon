import { createFileRoute } from "@tanstack/react-router";
import { StudioHud } from "@/components/overlay/studio-hud";
import { Studio } from "@/components/sovereign/studio";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-bg text-fg">
      {ready ? (
        <Studio />
      ) : (
        <div className="flex h-full items-center justify-center">
          <p className="font-display text-2xl tracking-tight">The Sovereign</p>
        </div>
      )}
      <StudioHud />
    </main>
  );
}
