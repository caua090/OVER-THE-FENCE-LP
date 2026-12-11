"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";

export default function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const previousScrollBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = "auto";
      const smoother = ScrollSmoother.create({ wrapper: "#smooth-wrapper", content: "#smooth-content", smooth: 1, smoothTouch: 0.1 });
      gsap.utils.toArray<HTMLElement>(".about h2, .sound h2, .live h2, .videos h2").forEach((title) => {
        gsap.from(title, {
          opacity: 0,
          y: 32,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: title, start: "top 90%", once: true },
        });
      });
      const navigate = (event: MouseEvent) => {
        const target = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
        const id = target?.getAttribute("href")?.slice(1);
        const section = id && document.getElementById(id);
        if (!section) return;
        event.preventDefault();
        smoother.scrollTo(section, true, "top top");
        history.pushState(null, "", `#${id}`);
      };
      document.addEventListener("click", navigate);
      return () => { document.removeEventListener("click", navigate); smoother.kill(); document.documentElement.style.scrollBehavior = previousScrollBehavior; };
    });
    return () => motion.revert();
  }, []);
  return null;
}
