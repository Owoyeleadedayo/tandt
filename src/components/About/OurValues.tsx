import { Trophy, Medal, Lightbulb, Globe, BarChart3, Flag } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const values = [
  {
    icon: Trophy,
    title: "Quality",
    desc: "We maintain high standards in every design, material and construction project.",
  },
  {
    icon: Medal,
    title: "Commitment",
    desc: "We are dedicated to delivering excellent results and meeting our clients' expectations.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    desc: "We embrace creative ideas and modern technology to deliver better solutions.",
  },
  {
    icon: Globe,
    title: "Openness",
    desc: "We believe in transparency, honest communication and strong client relationships.",
  },
  {
    icon: BarChart3,
    title: "Growth",
    desc: "We continuously improve our skills, processes and services to create greater value.",
  },
  {
    icon: Flag,
    title: "Leadership",
    desc: "We lead with expertise, responsibility and a commitment to excellence.",
  },
];

const OurValues = () => {
  const root = useReveal();

  return (
    <section
      ref={root}
      className="bg-[#F0F2F4] px-6 md:px-12 lg:px-16 flex flex-col gap-10 md:gap-16"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-between md:justify-between">
        <p
          data-reveal="left"
          className="text-xs uppercase tracking-widest text-[#40403E] font-['Josefin_Sans']"
        >
          Our values
        </p>
        <h2
          data-reveal="right"
          className="max-w-lg text-3xl md:text-5xl font-normal leading-tight text-slate-900 font-['Josefin_Sans'] md:w-1/2"
        >
          The values that drive{" "}
          <span className="text-[#016CCF]">everything</span> we do
        </h2>
      </div>

      <div
        data-reveal-group
        className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-14"
      >
        {values.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="flex flex-col gap-3 border-b border-black/10 pb-8"
          >
            <Icon className="size-6 text-[#016CCF]" strokeWidth={1.5} />
            <h3 className="text-2xl md:text-3xl font-normal text-slate-900 font-['Montserrat']">
              {title}
            </h3>
            <p className="max-w-xs text-sm md:text-base text-[#40403E] font-['Josefin_Sans']">
              {desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurValues;
