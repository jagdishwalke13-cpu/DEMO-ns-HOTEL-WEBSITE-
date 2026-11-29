"use client";

import { useEffect, useRef, useState } from "react";
import { HERO_MEDIA_QUERY } from "@/config/theme";
import { cn } from "@/lib/utilities";

interface HeroVideoProps {
  desktopVideoSrc: string;
  mobileVideoSrc: string;
  desktopPosterSrc: string;
  mobilePosterSrc: string;
  desktopVideoAvailable: boolean;
  mobileVideoAvailable: boolean;
  desktopPosterAvailable: boolean;
  mobilePosterAvailable: boolean;
  alt: string;
}

type ViewportMode = "desktop" | "mobile";

export function HeroVideo({
  desktopVideoSrc,
  mobileVideoSrc,
  desktopPosterSrc,
  mobilePosterSrc,
  desktopVideoAvailable,
  mobileVideoAvailable,
  desktopPosterAvailable,
  mobilePosterAvailable,
  alt,
}: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [viewportMode, setViewportMode] = useState<ViewportMode | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [hasVideoError, setHasVideoError] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  useEffect(() => {
    const viewportMq = window.matchMedia(HERO_MEDIA_QUERY);
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncPreferences = () => {
      const nextMode: ViewportMode = viewportMq.matches ? "desktop" : "mobile";
      setViewportMode((prev) => {
        if (prev !== nextMode) {
          setIsVideoReady(false);
          setHasVideoError(false);
          setAutoplayBlocked(false);
        }
        return nextMode;
      });
      setPrefersReducedMotion(motionMq.matches);
    };

    syncPreferences();

    viewportMq.addEventListener("change", syncPreferences);
    motionMq.addEventListener("change", syncPreferences);

    return () => {
      viewportMq.removeEventListener("change", syncPreferences);
      motionMq.removeEventListener("change", syncPreferences);
    };
  }, []);

  const isSelectedVideoAvailable =
    viewportMode === "desktop"
      ? desktopVideoAvailable
      : viewportMode === "mobile"
        ? mobileVideoAvailable
        : false;

  const activeVideoSrc =
    viewportMode && !prefersReducedMotion && isSelectedVideoAvailable && !hasVideoError
      ? viewportMode === "desktop"
        ? desktopVideoSrc
        : mobileVideoSrc
      : null;

  const activePosterSrc =
    viewportMode === "desktop"
      ? desktopPosterAvailable
        ? desktopPosterSrc
        : undefined
      : mobilePosterAvailable
        ? mobilePosterSrc
        : undefined;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !activeVideoSrc) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const attemptPlay = async () => {
      try {
        await video.play();
        setAutoplayBlocked(false);
      } catch {
        setAutoplayBlocked(true);
      }
    };

    void attemptPlay();
  }, [activeVideoSrc]);

  const showPosterImage = desktopPosterAvailable || mobilePosterAvailable;

  return (
    <div
      className="absolute inset-0 overflow-hidden bg-[#080808]"
      data-hero-mode={viewportMode ?? "ssr"}
      data-hero-video={activeVideoSrc ?? "poster-only"}
    >
      {/* Immediate responsive poster layer: browser downloads only the active breakpoint poster */}
      {showPosterImage ? (
        <picture className="pointer-events-none absolute inset-0 block h-full w-full">
          {desktopPosterAvailable ? (
            <source media={HERO_MEDIA_QUERY} srcSet={desktopPosterSrc} />
          ) : null}
          <img
            src={mobilePosterAvailable ? mobilePosterSrc : desktopPosterSrc}
            alt={alt}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[50%_38%] md:object-center"
          />
        </picture>
      ) : (
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,#252525_0%,#080808_72%)]"
          aria-hidden="true"
        />
      )}

      {/* Single responsive video element mounted only on client for the active viewport width */}
      {activeVideoSrc && !autoplayBlocked ? (
        <video
          key={viewportMode}
          ref={videoRef}
          src={activeVideoSrc}
          poster={activePosterSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          controls={false}
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden="true"
          tabIndex={-1}
          onCanPlay={() => setIsVideoReady(true)}
          onPlaying={() => setIsVideoReady(true)}
          onError={() => {
            setHasVideoError(true);
            setIsVideoReady(false);
          }}
          className={cn(
            "pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
            viewportMode === "desktop" ? "object-center" : "object-[50%_38%]",
            isVideoReady ? "opacity-100" : "opacity-0"
          )}
        />
      ) : null}
    </div>
  );
}
