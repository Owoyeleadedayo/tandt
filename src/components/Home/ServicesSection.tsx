import { ArrowUpRight } from "lucide-react";
import RC from "../../assets/images/RC.jpg"
import SP from "../../assets/images/SP.jpg";
import GC from "../../assets/images/gc.jpg";
import ED from "../../assets/images/ED.jpg";
import PP from "../../assets/images/PP.jpg";
import ID from "../../assets/images/ID.jpg";
import { useReveal } from "@/hooks/useReveal";

type Service = { title: string; image: string };

// Replace with your own images in /public/services/
const col1: Service[] = [
  { title: "Remodel construction", image: RC },
  { title: "Space planning", image: SP },
];
const col2: Service[] = [
  { title: "General construction", image: GC },
  { title: "Exterior design", image: ED },
];
const col3: Service[] = [
  { title: "Project planning", image: PP },
  { title: "Interior design", image: ID },
];



function ServiceCard({ title, image }: Service) {
  return (
    <a className="group relative block aspect-4/4 w-full overflow-hidden rounded-3xl bg-slate-300">
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
      <span className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-sm transition-colors group-hover:bg-blue-600">
        <ArrowUpRight className="size-4" />
      </span>
      <h3 className="absolute bottom-4 left-4 right-4 text-xl font-medium text-white font-['Josefin_Sans'] md:text-2xl capitalize">
        {title}
      </h3>
    </a>
  );
}

export default function ServicesSection() {
    const root = useReveal();
  return (
    <section ref={root} className="bg-slate-100 px-6 md:px-12 lg:px-16">
      <div className="w-full grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* Column 1: header + cards */}
        <div data-reveal-group className="flex flex-col gap-4">
          <div className="mb-6 lg:mb-10">
            <p className="mb-2 text-xs uppercase font-bold tracking-wide font-['Josefin_Sans']">
              Our services
            </p>
            <h2 className="text-3xl md:text-5xl font-normal font-['Josefin_Sans'] text-slate-900">
              A comprehensive set of{" "}
              <span className="text-blue-600">services</span>
            </h2>
            
          </div>
          {col1.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>

        {/* Column 2: nudged down */}
        <div
          data-reveal-group
          className="flex flex-col gap-4 sm:/mt-12 lg:mt-20"
        >
          {col2.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>

        {/* Column 3: starts at top */}
        <div
          data-reveal-group
          className="flex flex-col gap-4 sm:col-span-2 sm:grid sm:grid-cols-2 lg:col-span-1 lg:flex mt-5"
        >
          {col3.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
