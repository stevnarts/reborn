"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { DotLottieReact, setWasmUrl, type DotLottie } from "@lottiefiles/dotlottie-react";
import { successLottie } from "@/lib/successLottie";

// WASM du lecteur auto-hébergé (pas de dépendance à un CDN)
if (typeof window !== "undefined") setWasmUrl(new URL("/lottie/dotlottie-player.wasm", window.location.origin).href);

export default function SuccessAnimation() {
  const [player, setPlayer] = useState<DotLottie | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!player) return;
    const onLoad = () => setLoaded(true);
    player.addEventListener("load", onLoad);
    return () => player.removeEventListener("load", onLoad);
  }, [player]);

  return (
    <div className="relative size-28">
      {!loaded && (
        <span className="absolute inset-[10px] grid place-items-center rounded-full bg-azure text-white">
          <Check className="size-10" strokeWidth={3} />
        </span>
      )}
      <DotLottieReact data={successLottie} autoplay dotLottieRefCallback={setPlayer} className="absolute inset-0" />
    </div>
  );
}
