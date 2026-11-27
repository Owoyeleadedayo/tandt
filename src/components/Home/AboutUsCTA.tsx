import { useRef, useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import Innovation from "../../assets/images/Screenshot 2026-11-20 at 10.47.48.jpeg";
import PT from "../../assets/images/bgj.jpg";
import QD from "../../assets/images/Screenshot 2026-11-20 at 11.21.11.jpeg";
import { ArrowRight } from "lucide-react";

const AboutUsCTA = () => {

  const expertise = [
    {
      title: "Architectural Design",
      desc: "Full-service architectural design tailored to residential, commercial and mixed-use spaces, ensuring your project's functionality and aesthetic.",
      image: Innovation,
    },
    {
      title: "Interior Architecture",
      desc: "Thoughtful interior planning that balances comfort, flow and style for every space.",
      image: PT,
    },
    {
      title: "3D Visualization",
      desc: "Realistic 3D renders that let you see your project before construction begins.",
      image: QD,
    },
    {
      title: "Project Management",
      desc: "Careful coordination of timelines, budgets and teams from concept to completion.",
      image: Innovation,
    },
    {
      title: "Furniture Design",
      desc: "Custom furniture designed to fit your space and complement your interior.",
      image: PT,
    },
    {
      title: "House Redesign",
      desc: "Remodelling and redesign that gives existing homes a new look and better function.",
      image: QD,
    },
  ];

  const root = useReveal();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number, focus = false) => {
    setActive(i);
    if (focus) tabs.current[i]?.focus();
    tabs.current[i]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  };

 const onKeyDown = (e: React.KeyboardEvent) => {
   const last = expertise.length - 1;
   let next: number;

   if (e.key === "ArrowDown" || e.key === "ArrowRight")
     next = active === last ? 0 : active + 1;
   else if (e.key === "ArrowUp" || e.key === "ArrowLeft")
     next = active === 0 ? last : active - 1;
   else if (e.key === "Home") next = 0;
   else if (e.key === "End") next = last;
   else return;

   e.preventDefault();
   select(next, true);
 };

  return (
    <div
      ref={root}
      className="relative bg-[#F0F2F4] py-10 md:py-20 px-6 md:px-12 lg:px-16 flex flex-col  h-full gap-4 md:gap-18"
    >
      <div className="flex flex-col md:flex-row items-start justify-between parentDiv">
        <h2
          data-reveal="left"
          className="mb-2 text-xs uppercase font-bold tracking-wide font-['Josefin_Sans']"
        >
          About Us
        </h2>

        <div
          data-reveal="right"
          className="relative flex flex-col items-end justify-end gap-6"
        >
          <p className="text-3xl md:text-5xl font-normal max-w-2xl font-['Josefin_Sans'] text-slate-900">
            Innovative architectural and construction solutions for better
            living.
          </p>
          <a
            href="/projects"
            className="hidden items-center gap-1 text-sm font-['Josefin_Sans'] md:flex"
          >
            Learn More <ArrowRight className="size-4" />
          </a>
        </div>
      </div>

      <div
        data-reveal="bottom"
        className="grid grid-cols-1 gap-4 lg:grid-cols-[340px_1fr] lg:gap-8"
      >
        {/* Tabs */}
        <div
          role="tablist"
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
          className="flex snap-x gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:h-[520px] lg:flex-col lg:gap-1 lg:overflow-visible lg:rounded-3xl lg:bg-white lg:p-2 lg:pb-2"
        >
          {expertise.map((item, i) => {
            const isActive = active === i;
            return (
              <button
                key={item.title}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`exp-tab-${i}`}
                aria-selected={isActive}
                aria-controls="exp-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => select(i)}
                className={`group flex shrink-0 snap-start cursor-pointer items-center gap-3 rounded-full border px-4 py-2 text-left font-['Josefin_Sans'] transition-all duration-300 lg:flex-1 lg:rounded-2xl lg:border-0 lg:px-5 lg:py-0 ${
                  isActive
                    ? "border-[#016CCF] bg-[#016CCF] text-white"
                    : "border-black/10 bg-white text-black hover:bg-[#016CCF]/10"
                }`}
              >
                <span
                  className={`text-sm tabular-nums ${
                    isActive ? "text-white/70" : "text-[#40403E]/60"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="whitespace-nowrap text-base lg:whitespace-normal lg:text-xl">
                  {item.title}
                </span>
                <ArrowRight
                  className={`ml-auto hidden size-5 transition-all duration-300 lg:block ${
                    isActive
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Image panel */}
        <div
          id="exp-panel"
          role="tabpanel"
          aria-labelledby={`exp-tab-${active}`}
          className="relative h-[380px] overflow-hidden rounded-3xl bg-slate-200 md:h-[460px] lg:h-[520px]"
        >
          {expertise.map((item, i) => (
            <img
              key={item.title}
              src={item.image}
              alt={i === active ? item.title : ""}
              aria-hidden={i !== active}
              className={`absolute inset-0 size-full object-cover transition-all duration-700 ease-out ${
                i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
              }`}
            />
          ))}

          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

          {expertise.map((item, i) => (
            <div
              key={item.title}
              aria-hidden={i !== active}
              className={`absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 text-white transition-all duration-500 md:p-8 ${
                i === active
                  ? "translate-y-0 opacity-100 delay-150"
                  : "pointer-events-none translate-y-4 opacity-0"
              }`}
            >
              <span className="text-sm text-white/70 font-['Josefin_Sans']">
                {String(i + 1).padStart(2, "0")} /{" "}
                {String(expertise.length).padStart(2, "0")}
              </span>
              <h3 className="text-2xl font-light md:text-4xl font-['Josefin_Sans']">
                {item.title}
              </h3>
              <p className="max-w-xl text-sm text-white/80 md:text-base font-['Josefin_Sans']">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutUsCTA;
