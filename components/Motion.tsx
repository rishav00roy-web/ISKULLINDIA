"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Scroll animations (GSAP + ScrollTrigger), loaded after the page is already readable.
 * Only things still below the screen are animated, so nothing on view flickers, and the page is complete without this script.
 * Off for visitors who ask their device for less motion.
 */
export function Motion() {
  const path = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let gone = false;
    let undo = () => {};
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (gone) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        const below = (sel: string) => gsap.utils.toArray<HTMLElement>(sel).filter((e) => e.getBoundingClientRect().top > window.innerHeight);
        const enter = (sel: string, from: gsap.TweenVars, to: gsap.TweenVars) => {
          const items = below(sel);
          if (!items.length) return;
          gsap.set(items, from);
          ScrollTrigger.batch(items, { start: "top 90%", once: true, onEnter: (b) => gsap.to(b, { ...to, stagger: 0.12, overwrite: true, clearProps: Object.keys(from).join(",") }) });
        };
        // Programme cards and photos open from one side, like the slanted edges of the design.
        enter("main .pcard", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power3.out" });
        enter("main .shots .photo, main .pics .photo, main .sec_c > .photo", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power3.out" });
        // Steps arrive in order.
        enter("main .stages li", { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" });
        // The vision statement lights up word by word as it is scrolled past.
        gsap.utils.toArray<HTMLElement>("main .words").forEach((q) => {
          gsap.fromTo(q.children, { opacity: 0.25 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: q, start: "top 88%", end: "bottom 55%", scrub: 0.4 } });
        });
      });
      undo = () => ctx.revert();
    })();
    return () => { gone = true; undo(); };
  }, [path]);
  return null;
}
