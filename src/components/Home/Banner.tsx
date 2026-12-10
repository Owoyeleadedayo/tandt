import { useEffect, useRef } from "react";
import { useReveal } from "@/hooks/useReveal";
import BG from "../../assets/images/bayo.mp4";

const Banner = () => {
  const root = useReveal();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.4;
    }
  }, []);

  return (
    <section
      ref={root}
      className="relative flex w-full h-150 md:h-screen items-start justify-start overflow-hidden"
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 size-full object-cover"
      >
        <source src={BG} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/85" />

      <div
        data-reveal="left"
        className="relative w-full h-full z-10 py-30 px-6 md:px-12 lg:px-12 flex flex-col items-start gap-10 md:gap-30 lg:gap-50 mt-16"
      >
        <h1 className="text-white font-['Josefin_Sans'] text-2xl md:text-2xl lg:text-5xl font-bold leading-tight max-w-3xl capitalize">
          We are committed to satisfying our client with a touch of excellence
          leaving a landmark with our services.
        </h1>

        <div className="flex flex-col w-full h-full md:flex-row items-start md:items-start justify-between">
          <button className="text-white font-['Josefin_Sans'] border bg-[#016CCF] border-none px-4 py-2 rounded-xl cursor-pointer">
            Get in Touch
          </button>

          <p className="text-white font-['Josefin_Sans'] text-base md:text-lg lg:text-xl max-w-lg">
            We provide professional architectural services, from concept
            development and building design to planning and project execution.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Banner;
