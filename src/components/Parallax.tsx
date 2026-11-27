"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import BG from "../assets/images/bb.jpg"


gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Parallax() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Background moves slower than the page
      gsap.to(".bg", {
        yPercent: 30,
        ease: "none", // important: keep it linear
        scrollTrigger: {
          trigger: ".section",
          start: "top bottom", // when section top hits viewport bottom
          end: "bottom top", // when section bottom leaves viewport top
          scrub: true,
        },
      });

      // Foreground text moves faster (opposite direction)
      gsap.to(".fg", {
        yPercent: -40,
        ease: "none",
        scrollTrigger: {
          trigger: ".section",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: container },
  );

  return (
    <div ref={container}>
      <section className="section relative h-screen overflow-hidden">
        <img
          src={BG}
          alt=""
          className="bg absolute inset-0 h-[130%] w-full object-cover"
        />
        <h2 className="fg relative z-10 text-black text-7xl font-bold">
          Built to last
        </h2>
      </section>
    </div>
  );
}
