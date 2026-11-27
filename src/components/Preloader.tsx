import { useLayoutEffect, useState } from "react";
import gsap from "gsap";

const Preloader = () => {
  const [visible, setVisible] = useState(true);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const counter1 = document.querySelector(".counter-1");
      const counter2 = document.querySelector(".counter-2");
      const counter3 = document.querySelector(".counter-3");

      const numHeight = 100;

      gsap.to(counter3, {
        y: -110 * numHeight,
        duration: 5,
        ease: "power2.inOut",
      });

      gsap.to(counter2, {
        y: -10 * numHeight,
        duration: 6,
        ease: "power2.inOut",
      });

      gsap.to(counter1, {
        y: -numHeight,
        duration: 2,
        delay: 4,
        ease: "power2.inOut",
      });

      const tl = gsap.timeline({
        onComplete: () => setVisible(false),
      });

      tl.from(
        ".loader-1",
        {
          width: 0,
          duration: 6,
          ease: "power2.inOut",
        },
        0,
      );

      tl.from(
        ".loader-2",
        {
          width: 0,
          duration: 6,
          delay: 1.9,
          ease: "power2.inOut",
        },
        0,
      );

      tl.to(
        ".digit",
        {
          top: "-150px",
          stagger: 0.25,
          duration: 1,
          ease: "power4.inOut",
        },
        6,
      );

      tl.to(
        ".loader",
        {
          backgroundColor: "transparent",
          duration: 0.1,
        },
        6,
      );

      tl.to(
        ".loader-1",
        {
          rotate: 90,
          y: -50,
          duration: 0.5,
        },
        6,
      );

      tl.to(
        ".loader-2",
        {
          x: -75,
          y: 75,
          duration: 0.5,
        },
        6,
      );

      tl.to(
        ".loader",
        {
          scale: 40,
          duration: 1,
          ease: "power2.inOut",
        },
        7,
      );

      tl.to(
        ".loader",
        {
          rotate: 45,
          y: 500,
          x: 2000,
          duration: 1,
          ease: "power2.inOut",
        },
        7,
      );

      tl.to(
        ".loading-screen",
        {
          opacity: 0,
          duration: 0.5,
          ease: "power1.inOut",
        },
        7.5,
      );
    });

    return () => ctx.revert();
  }, []);

  if (!visible) return null;

  return (
    <div className="loading-screen fixed inset-0 z-9999 h-dvh w-full overflow-hidden bg-black text-white pointer-events-none">
      {/* Loader */}
      <div className="loader absolute left-1/2 top-1/2 flex h-2.75 w-55 sm:h-12.5 sm:w-75 -translate-x-1/2 -translate-y-1/2 bg-[#505050]">
        <div className="loader-1 relative h-full w-36.25 bg-white sm:w-50" />
        <div className="loader-2 relative h-full w-18.75 bg-white sm:w-25" />
      </div>
      <div className="absolute left-1/2 top-[calc(50%+50px)] -translate-x-1/2 whitespace-nowrap">
        <h2 className="text-sm font-sans font-medium tracking-tight sm:text-base capitalize">
          Welcome to Tools and Techniques services ltd
        </h2>
      </div>

      {/* Counter */}
      <div className="counter absolute bottom-6.25 left-5 flex items-start gap-0 h-25 overflow-hidden text-[65px] font-semibold font-sans leading-25 tracking-normal sm:bottom-12.5 sm:left-12.5 sm:text-[100px]">
        <div className="counter-1 digit relative h-25 w-fit">
          <div className="num h-25 leading-25">0</div>
          <div className="num relative left-6.25 h-25 leading-25">1</div>
        </div>

        <div className="counter-2 digit relative h-25">
          {[0, 2, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num, i) => (
            <div key={i} className="num h-25 leading-25">
              {num}
            </div>
          ))}
        </div>

        <div className="counter-3 digit relative h-25">
          {Array.from({ length: 111 }, (_, i) => (
            <div key={i} className="num h-25 leading-25">
              {i % 10}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Preloader;
