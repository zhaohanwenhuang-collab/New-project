"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SiteSettings } from "@/lib/settings";

export function Hero({ settings }: { settings: SiteSettings }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 160]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0.25]);

  function toggleSound() {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      videoRef.current.volume = nextMuted ? 0 : 0.85;

      if (!nextMuted) {
        videoRef.current.play().catch(() => {
          setIsMuted(true);
        });
      }
    }
  }

  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          autoPlay
          muted={isMuted}
          loop
          playsInline
          preload="metadata"
          poster={settings.heroPoster}
        >
          <source src={settings.heroVideo} type="video/mp4" />
        </video>
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.58),rgba(0,0,0,.24)_38%,#05060a_96%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(70,125,255,.18),transparent_34rem)]" />

      <button
        type="button"
        onClick={toggleSound}
        aria-label={isMuted ? "打开背景视频声音" : "关闭背景视频声音"}
        title={isMuted ? "打开声音" : "关闭声音"}
        className="absolute right-5 top-[calc(50%+11rem)] z-20 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-black/45 text-white shadow-glow backdrop-blur-xl transition hover:border-blue-300/70 hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 md:right-8 md:top-auto md:bottom-12"
      >
        {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
      </button>

      <motion.div
        style={{ opacity }}
        className="container relative z-10 flex min-h-[100svh] items-center justify-center pt-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 34, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1] }}
          className="mx-auto max-w-5xl text-center"
        >
          <p className="kicker mb-6">{settings.heroKicker}</p>
          <h1 className="text-balance text-5xl font-semibold leading-[1.05] tracking-normal text-white md:text-7xl lg:text-8xl">
            {settings.heroTitle}
          </h1>
          <p className="mx-auto mt-7 max-w-3xl text-balance text-base leading-8 text-white/70 md:text-xl">
            {settings.heroSubtitle}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/projects">
                <Play className="h-4 w-4 fill-current" />
                {settings.primaryButtonText}
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">
                {settings.secondaryButtonText}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
