import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import p1 from "../../assets/images/expert.jpg"; // your images
import p2 from "../../assets/images/expert.jpg";
import p3 from "../../assets/images/expert.jpg";
import p4 from "../../assets/images/expert.jpg";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const projects = [
  { title: "Building construction in Los Angeles, CA", image: p1 },
  { title: "Kitchen remodeling in Hollywood Hills, CA", image: p2 },
  { title: "Interior design in Lagos, NG", image: p3 },
  { title: "Exterior design in Abuja, NG", image: p4 },
];

export default function ProjectsSection() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const distance = () =>
        track.current!.scrollWidth - root.current!.clientWidth;

      gsap.to(track.current, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="flex h-80vh md:h-80vh flex-col justify-center gap-8 overflow-hidden bg-[#F0F2F4]"
    >
      <div className="flex items-end justify-between px-6 md:px-12 lg:px-16">
        <div>
          <p className="mb-2 text-xs uppercase font-bold tracking-wide font-['Josefin_Sans']">
            Recent works
          </p>
          <h2 className="text-3xl md:text-5xl font-normal font-['Josefin_Sans'] text-slate-900">
            Take a look at our most <br />
            recent <span className="text-[#016CCF]">projects</span>
          </h2>
        </div>
        <a
          href="/projects"
          className="hidden items-center gap-1 text-sm font-['Josefin_Sans'] md:flex"
        >
          Browse portfolio <ArrowRight className="size-4" />
        </a>
      </div>

      <div ref={track} className="flex w-max gap-4 px-6 md:px-12 lg:px-16">
        {projects.map((p, i) => (
          <article
            key={p.title}
            className="group relative h-[50vh] w-[85vw] shrink-0 overflow-hidden rounded-3xl md:w-[55vw] lg:w-[42vw]"
          >
            <img
              src={p.image}
              alt={p.title}
              className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end gap-4 text-white font-['Josefin_Sans']">
              <span className="text-sm">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-xl md:text-3xl font-light leading-tight">
                {p.title}
              </h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
