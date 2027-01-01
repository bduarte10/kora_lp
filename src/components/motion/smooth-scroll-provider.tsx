"use client";

import Lenis from "lenis";
import { type ReactNode, useEffect } from "react";

type GsapBundle = {
  gsap: typeof import("gsap").default;
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
};

let gsapPromise: Promise<GsapBundle> | null = null;

async function loadGsap(): Promise<GsapBundle> {
  if (!gsapPromise) {
    gsapPromise = Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        gsap.registerPlugin(ScrollTrigger);
        return { gsap, ScrollTrigger };
      },
    );
  }
  return gsapPromise;
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
    });

    let active = true;
    let rafId = 0;
    let bundleRef: GsapBundle | null = null;
    let tickerFn: ((time: number) => void) | null = null;
    let scrollListener: (() => void) | null = null;

    function raf(time: number) {
      if (!active || tickerFn) return;
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    }
    rafId = window.requestAnimationFrame(raf);

    loadGsap().then((bundle) => {
      if (!active) return;
      window.cancelAnimationFrame(rafId);
      bundleRef = bundle;
      scrollListener = () => bundle.ScrollTrigger.update();
      tickerFn = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", scrollListener);
      bundle.gsap.ticker.add(tickerFn);
      bundle.gsap.ticker.lagSmoothing(0);
    });

    return () => {
      active = false;
      window.cancelAnimationFrame(rafId);
      if (bundleRef && tickerFn) {
        bundleRef.gsap.ticker.remove(tickerFn);
      }
      if (scrollListener) {
        lenis.off("scroll", scrollListener);
      }
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
