import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);


export const useReveal = () => {
  const root = useRef<HTMLDivElement>(null);
  const offsets: Record<string, { x?: number; y?: number }> = {
    top: { y: -60 }, // slides down from above
    bottom: { y: 60 }, // slides up from below
    left: { x: -60 },
    right: { x: 60 },
  };

  useGSAP(
    () => {
      const scrollTrigger = (trigger: Element) => ({
        trigger,
        start: "top 75%",
        once: true,
      });

      // single elements: data-reveal, data-reveal="left", data-reveal="right"
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const dir = el.dataset.reveal || "bottom";
        gsap.from(el, {
          ...(offsets[dir] ?? offsets.bottom),
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: scrollTrigger(el),
        });
      });

      // groups: children reveal one after another
      gsap.utils
        .toArray<HTMLElement>("[data-reveal-group]")
        .forEach((group) => {
          gsap.from(group.children, {
            y: 60,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: scrollTrigger(group),
          });
        });
    },
    { scope: root },
  );

  return root;
};
