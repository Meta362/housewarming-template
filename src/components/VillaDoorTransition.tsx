import { useCallback, useEffect, useRef, useState } from "react";
import { SkipForward } from "lucide-react";

interface VillaDoorTransitionProps {
  active: boolean;
  videoUrl: string;
  exteriorImageUrl: string;
  interiorImageUrl: string;
  crossfadeLeadSeconds?: number;
  onEnteringInterior: () => void;
  onComplete: () => void;
}

type TransitionMode = "video" | "fallback";

/**
 * Full-card cinematic transition from the villa exterior through the opening front doors
 * into the housewarming invitation interior. Plays `/villa-intro.mp4` when present and
 * seamlessly falls back to a 3D double-door animation using the exterior/interior images.
 */
export function VillaDoorTransition({
  active,
  videoUrl,
  exteriorImageUrl,
  interiorImageUrl,
  crossfadeLeadSeconds = 0.75,
  onEnteringInterior,
  onComplete,
}: VillaDoorTransitionProps) {
  const hasVideo = Boolean(videoUrl && videoUrl.trim());
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const enteringRef = useRef(false);
  const completedRef = useRef(false);
  const completeTimerRef = useRef<number | null>(null);
  const fallbackEnterTimerRef = useRef<number | null>(null);
  const videoStallTimerRef = useRef<number | null>(null);

  const [mode, setMode] = useState<TransitionMode>(() => (hasVideo ? "video" : "fallback"));
  const [isEntering, setIsEntering] = useState(false);
  const [frameSize, setFrameSize] = useState<{ width: number; height: number } | null>(null);

  const clearTimers = useCallback(() => {
    if (completeTimerRef.current !== null) {
      window.clearTimeout(completeTimerRef.current);
      completeTimerRef.current = null;
    }
    if (fallbackEnterTimerRef.current !== null) {
      window.clearTimeout(fallbackEnterTimerRef.current);
      fallbackEnterTimerRef.current = null;
    }
    if (videoStallTimerRef.current !== null) {
      window.clearTimeout(videoStallTimerRef.current);
      videoStallTimerRef.current = null;
    }
  }, []);

  const finishTransition = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    clearTimers();
    onComplete();
  }, [clearTimers, onComplete]);

  const beginEntering = useCallback(
    (fadeDurationMs: number) => {
      if (!enteringRef.current) {
        enteringRef.current = true;
        setIsEntering(true);
        onEnteringInterior();
      }
      if (completeTimerRef.current === null && !completedRef.current) {
        completeTimerRef.current = window.setTimeout(() => {
          finishTransition();
        }, fadeDurationMs);
      }
    },
    [finishTransition, onEnteringInterior]
  );

  const handleSkip = useCallback(() => {
    if (!enteringRef.current) {
      enteringRef.current = true;
      setIsEntering(true);
      onEnteringInterior();
    }
    finishTransition();
  }, [finishTransition, onEnteringInterior]);

  // Match exact 9:16 cover-scaled dimensions of villa-exterior.jpg inside the card stage
  useEffect(() => {
    if (!active) return;

    const updateSize = () => {
      const el = stageRef.current;
      if (!el) return;
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;

      const imgAspect = 756 / 1344;
      const stageAspect = w / h;
      const width = stageAspect > imgAspect ? w : h * imgAspect;
      const height = stageAspect > imgAspect ? w / imgAspect : h;
      setFrameSize({ width, height });
    };

    updateSize();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateSize) : null;
    if (ro && stageRef.current) ro.observe(stageRef.current);
    window.addEventListener("resize", updateSize);

    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", updateSize);
    };
  }, [active]);

  // Reset and start playback whenever transition becomes active
  useEffect(() => {
    if (!active) {
      clearTimers();
      enteringRef.current = false;
      completedRef.current = false;
      setIsEntering(false);
      setMode(hasVideo ? "video" : "fallback");
      return;
    }

    enteringRef.current = false;
    completedRef.current = false;
    setIsEntering(false);

    if (!hasVideo) {
      setMode("fallback");
      return;
    }

    setMode("video");

    const videoEl = videoRef.current;
    if (!videoEl) {
      setMode("fallback");
      return;
    }

    videoEl.currentTime = 0;

    // Guard against missing/slow video stalls so guests never wait on a frozen frame
    videoStallTimerRef.current = window.setTimeout(() => {
      if (!enteringRef.current && !completedRef.current) {
        setMode("fallback");
      }
    }, 4000);

    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        if (videoStallTimerRef.current !== null) {
          window.clearTimeout(videoStallTimerRef.current);
          videoStallTimerRef.current = null;
        }
        setMode("fallback");
      });
    }

    return () => {
      clearTimers();
    };
  }, [active, hasVideo, videoUrl, clearTimers]);

  // Fallback 3D doorway timeline when video is absent or cannot play
  useEffect(() => {
    if (!active || mode !== "fallback") return;

    fallbackEnterTimerRef.current = window.setTimeout(() => {
      beginEntering(850);
    }, 2350);

    return () => {
      if (fallbackEnterTimerRef.current !== null) {
        window.clearTimeout(fallbackEnterTimerRef.current);
        fallbackEnterTimerRef.current = null;
      }
    };
  }, [active, mode, beginEntering]);

  if (!active) return null;

  return (
    <div
      ref={stageRef}
      className={`villa-transition-stage ${isEntering ? "entering" : ""}`}
      style={{
        backgroundImage: `url("${exteriorImageUrl}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      role="region"
      aria-label="Cinematic villa entrance transition"
    >
      {/* Skip pill button */}
      <button
        type="button"
        onClick={handleSkip}
        className="villa-skip-btn font-dangrek"
        aria-label="រំលងវីដេអូ"
      >
        <span>រំលង</span>
        <SkipForward size={13} className="text-gold-dark" />
      </button>

      {mode === "video" ? (
        <video
          ref={videoRef}
          src={videoUrl}
          poster={exteriorImageUrl}
          muted
          playsInline
          preload="auto"
          className="villa-transition-video"
          onLoadedData={() => {
            if (videoStallTimerRef.current !== null) {
              window.clearTimeout(videoStallTimerRef.current);
              videoStallTimerRef.current = null;
            }
          }}
          onPlaying={() => {
            if (videoStallTimerRef.current !== null) {
              window.clearTimeout(videoStallTimerRef.current);
              videoStallTimerRef.current = null;
            }
          }}
          onTimeUpdate={(e) => {
            const vid = e.currentTarget;
            if (
              vid.duration > 0 &&
              !Number.isNaN(vid.duration) &&
              vid.currentTime >= Math.max(0.2, vid.duration - crossfadeLeadSeconds)
            ) {
              beginEntering(850);
            }
          }}
          onEnded={() => {
            beginEntering(650);
          }}
          onError={() => {
            if (videoStallTimerRef.current !== null) {
              window.clearTimeout(videoStallTimerRef.current);
              videoStallTimerRef.current = null;
            }
            setMode("fallback");
          }}
        />
      ) : (
        <div className="villa-fallback-scene">
          {/* Interior glowing softly behind the actual carved doorway */}
          <div
            className="villa-fallback-interior"
            style={{ backgroundImage: `url("${interiorImageUrl}")` }}
          />

          {/* Exact-scaled exterior villa frame that walks down the pathway & opens the real doors */}
          <div
            className="villa-scene-frame"
            style={frameSize ? { width: `${frameSize.width}px`, height: `${frameSize.height}px` } : undefined}
          >
            {/* Exterior facade with exact wooden doorway cut out so interior shows through */}
            <div className="villa-exterior-cutout">
              <img src={exteriorImageUrl} alt="" className="villa-exterior-cutout-img" />
            </div>

            {/* Real carved wooden double doors sliced straight from villa-exterior.jpg */}
            <div className="villa-real-doorway" aria-hidden="true">
              <div className="villa-door-glow" />
              <div className="villa-real-door-leaf villa-real-door-left">
                <img src={exteriorImageUrl} alt="" className="villa-real-door-img-left" />
              </div>
              <div className="villa-real-door-leaf villa-real-door-right">
                <img src={exteriorImageUrl} alt="" className="villa-real-door-img-right" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Subtle warm golden caption during entrance */}
      <div className={`villa-transition-caption ${isEntering ? "opacity-0" : "opacity-100"}`}>
        <span className="font-dangrek text-xs text-emerald-900 font-semibold tracking-wider">
          ✨ សូមស្វាគមន៍ចូលមកកាន់គេហដ្ឋានថ្មី ✨
        </span>
      </div>
    </div>
  );
}
