"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { getLenis, setLenis } from "./lenis-store";

gsap.registerPlugin(ScrollTrigger);

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const EXPO = "expo.out";

function q<T extends Element = HTMLElement>(sel: string, root: ParentNode = document) {
  return Array.from(root.querySelectorAll<T & HTMLElement>(sel));
}

function markReady() {
  document.documentElement.classList.add("motion-ready");
}

/** Hero intro: media unveils, headline rises word by word, then support copy and CTA. */
function initHero() {
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (!hero) return () => {};

  const media = hero.querySelector<HTMLElement>("[data-hero-media]");
  const img = hero.querySelector<HTMLElement>("[data-hero-media] img");
  const words = q(".split-wi", hero);
  const rest = q("[data-hero-in]", hero);

  const tl = gsap.timeline({ defaults: { ease: EXPO } });
  if (media) {
    tl.fromTo(
      media,
      { clipPath: "inset(14% 10% 14% 10%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6 },
      0,
    );
  }
  if (img) tl.fromTo(img, { scale: 1.22 }, { scale: 1.06, duration: 2.2 }, 0);
  if (words.length) {
    tl.fromTo(words, { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.06 }, 0.25);
  }
  if (rest.length) {
    tl.fromTo(
      rest,
      { autoAlpha: 0, y: 18 },
      { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08 },
      0.55,
    );
  }

  // Scroll: the image sinks slightly as the hero leaves.
  const parallax = hero.querySelector<HTMLElement>("[data-hero-parallax]");
  if (parallax) {
    gsap.to(parallax, {
      yPercent: 14,
      ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
    });
  }

  // Pointer: additive drift on fine pointers only, reset on leave/blur/hidden.
  if (!img || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const xTo = gsap.quickTo(img, "x", { duration: 1.2, ease: "power3.out" });
  const yTo = gsap.quickTo(img, "y", { duration: 1.2, ease: "power3.out" });
  let frame = 0;
  const onMove = (e: PointerEvent) => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const r = hero.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      xTo(nx * -18);
      yTo(ny * -12);
    });
  };
  const reset = () => {
    xTo(0);
    yTo(0);
  };
  const onVis = () => document.hidden && reset();
  hero.addEventListener("pointermove", onMove);
  hero.addEventListener("pointerleave", reset);
  window.addEventListener("blur", reset);
  document.addEventListener("visibilitychange", onVis);
  return () => {
    cancelAnimationFrame(frame);
    hero.removeEventListener("pointermove", onMove);
    hero.removeEventListener("pointerleave", reset);
    window.removeEventListener("blur", reset);
    document.removeEventListener("visibilitychange", onVis);
  };
}

function initSplits() {
  q("[data-split]").forEach((el) => {
    if (el.closest("[data-hero]") || el.hasAttribute("data-scrub-words")) return;
    const words = q(".split-wi", el);
    if (!words.length) return;
    gsap.fromTo(
      words,
      { yPercent: 108 },
      {
        yPercent: 0,
        duration: 1,
        ease: EXPO,
        stagger: 0.05,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      },
    );
  });
}

function initReveals() {
  q("[data-reveal]").forEach((el) => {
    if (el.closest("[data-hero]")) return;
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 28 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      },
    );
  });

  q("[data-reveal-group]").forEach((group) => {
    const items = Array.from(group.children) as HTMLElement[];
    gsap.fromTo(
      items,
      { autoAlpha: 0, y: 32 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: group, start: "top 88%", once: true },
      },
    );
  });
}

function initImageReveals() {
  q("[data-reveal-img]").forEach((el) => {
    const img = el.querySelector("img");
    const tl = gsap.timeline({
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
      defaults: { ease: EXPO },
    });
    tl.fromTo(el, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4 });
    if (img) tl.fromTo(img, { scale: 1.2 }, { scale: 1, duration: 1.8 }, 0);
  });
}

function initParallax() {
  q("[data-parallax]").forEach((el) => {
    const amount = Number(el.dataset.parallax) || 8;
    gsap.fromTo(
      el,
      { yPercent: -amount },
      {
        yPercent: amount,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });
}

/** Manifesto: words light up as the reader scrolls through the paragraph. */
function initScrubWords() {
  q("[data-scrub-words]").forEach((el) => {
    const words = q(".split-wi", el);
    gsap.fromTo(
      words,
      { opacity: 0.16 },
      {
        opacity: 1,
        ease: "none",
        stagger: 0.1,
        scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 50%", scrub: true },
      },
    );
  });
}

/** Desktop: the collection rail is pinned and scrolls horizontally. */
function initHorizontal() {
  const cleanups: Array<() => void> = [];
  q("[data-hscroll]").forEach((section) => {
    const track = section.querySelector<HTMLElement>("[data-hscroll-track]");
    if (!track) return;
    section.classList.add("is-pinned");
    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
    gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    });
    cleanups.push(() => section.classList.remove("is-pinned"));
  });
  return () => cleanups.forEach((fn) => fn());
}

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Smooth scroll engine: Lenis only, never under reduced motion.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let tick: ((time: number) => void) | null = null;

    const start = () => {
      if (getLenis()) return;
      const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -80 }, autoRaf: false });
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(lenis);
    };
    const stop = () => {
      if (tick) gsap.ticker.remove(tick);
      tick = null;
      getLenis()?.destroy();
      setLenis(null);
    };

    if (!mq.matches) start();
    const onChange = () => {
      if (mq.matches) stop();
      else start();
      ScrollTrigger.refresh();
    };
    mq.addEventListener("change", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
      stop();
    };
  }, []);

  // Page choreography, rebuilt on every route.
  useIsoLayoutEffect(() => {
    getLenis()?.scrollTo(0, { immediate: true, force: true });

    const mm = gsap.matchMedia();
    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 1024px)",
      },
      (ctx) => {
        const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
        if (!motion) {
          markReady();
          return;
        }
        const cleanHero = initHero();
        initSplits();
        initReveals();
        initImageReveals();
        initParallax();
        initScrubWords();
        const cleanH = desktop ? initHorizontal() : () => {};
        markReady();
        return () => {
          cleanHero();
          cleanH();
        };
      },
    );

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => {});
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, [pathname]);

  return <>{children}</>;
}
