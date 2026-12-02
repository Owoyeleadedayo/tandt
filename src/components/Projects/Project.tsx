import { useReveal } from "@/hooks/useReveal";
import nightingale from "../../assets/images/nightingale.png"; // crop the photo from each slide
import adb from "../../assets/images/adb.png";
import yashem from "../../assets/images/yashem.png";
import lateef from "../../assets/images/lateef.png";
import goxia from "../../assets/images/goxia.png";
import healing from "../../assets/images/healing.png";

type Project = {
  title: string;
  type: string;
  location: string;
  status: "Completed" | "Proposed";
  image: string;
};

const projects: Project[] = [
  {
    title: "Nightingale Homes",
    type: "2nos of semi-detached duplex",
    location: "Ikota Villa, Lekki, Lagos",
    status: "Completed",
    image: nightingale,
  },
  {
    title: "ADB Homes",
    type: "5 unit terrace",
    location: "Orchid Road, Lekki, Lagos",
    status: "Proposed",
    image: adb,
  },
  {
    title: "Ya-Shem Network Ltd",
    type: "Office complex",
    location: "Yaba, Lagos",
    status: "Completed",
    image: yashem,
  },
  {
    title: "Mr Lateef",
    type: "Block of flat",
    location: "Water Corporation Road, Victoria Island, Lagos",
    status: "Completed",
    image: lateef,
  },
  {
    title: "Goxia Design & Engineering Ltd",
    type: "Office design & partitioning",
    location: "Heritage Building, Ikoyi, Lagos",
    status: "Completed",
    image: goxia,
  },
  {
    title: "Healing School, Christ Embassy",
    type: "Marquee tent",
    location: "Billings Way, Ikeja, Lagos",
    status: "Completed",
    image: healing,
  },
];

const [featured, ...rest] = projects;

const Project = () => {
  const root = useReveal();

  return (
    <section
      ref={root}
      className="bg-[#F0F2F4] px-6 md:px-12 lg:px-16 py-10 md:py-20 flex flex-col gap-8 md:gap-12"
    >
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div data-reveal="left" className="flex flex-col gap-3">
          <p className="text-xs uppercase tracking-widest text-[#40403E] font-['Josefin_Sans']">
            Works
          </p>
          <h2 className="text-3xl md:text-5xl font-normal leading-tight text-slate-900 font-['Josefin_Sans']">
            View recent <span className="text-[#016CCF]">projects</span>
          </h2>
        </div>
        <p
          data-reveal="right"
          className="max-w-md text-sm md:text-base text-[#40403E] font-['Josefin_Sans']"
        >
          A selection of our completed and proposed projects across Lagos.
        </p>
      </div>

      <article
        data-reveal="bottom"
        className="group relative h-[320px] overflow-hidden rounded-3xl md:h-[460px]"
      >
        <img
          src={featured.image}
          alt={featured.title}
          className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-6 text-white font-['Josefin_Sans'] md:p-10">
          <span className="text-sm text-white/80">{featured.location}</span>
          <h3 className="text-2xl font-light md:text-4xl">{featured.title}</h3>
          <span className="text-sm text-white/80">{featured.type}</span>
        </div>
      </article>

      <div className="grid grid-cols-1 items-start gap-x-8 gap-y-10 md:grid-cols-2 md:pb-16">
        {rest.map((p, i) => (
          <article
            key={p.title}
            data-reveal="bottom"
            className="flex flex-col gap-4 md:even:mt-16"
          >
            <div className="group relative aspect-4/3 overflow-hidden rounded-3xl bg-slate-300">
              <img
                src={p.image}
                alt={p.title}
                className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-['Josefin_Sans'] ${
                  p.status === "Completed"
                    ? "bg-[#016CCF] text-white"
                    : "bg-white text-black"
                }`}
              >
                {p.status}
              </span>
              <span className="absolute right-4 top-4 rounded-full bg-black/30 px-3 py-1 text-sm text-white backdrop-blur-sm font-['Josefin_Sans']">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-xs uppercase tracking-widest text-[#40403E]/70 font-['Josefin_Sans']">
                {p.location}
              </p>
              <h3 className="text-2xl md:text-3xl font-normal text-slate-900 font-['Josefin_Sans']">
                {p.title}
              </h3>
              <p className="text-sm md:text-base text-[#40403E] font-['Josefin_Sans']">
                {p.type}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Project;
