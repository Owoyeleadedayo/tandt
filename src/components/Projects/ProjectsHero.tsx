import { useReveal } from "@/hooks/useReveal";
import BG from "../../assets/images/cta-bg.jpeg";


const ProjectsHero = () => {
  const root = useReveal();

  return (
    <section ref={root} className="bg-[#F0F2F4]">
      <div className="relative flex min-h-80 items-end overflow-hidden md:min-h-100 lg:min-h-125">
        <img
          src={BG}
          alt=""
          aria-hidden
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#0B1220] via-[#0B1220]/90 to-[#0B1220]/40" />

        <div className="relative flex max-w-xl flex-col items-start gap-5 px-0 py-6 md:px-10 md:py-10 lg:px-12">
          <p
            data-reveal="bottom"
            className="text-xs uppercase tracking-widest text-white/60 font-['Josefin_Sans']"
          >
            Portfolio
          </p>

          <h1
            data-reveal="bottom"
            className="text-3xl font-normal leading-tight text-white md:text-4xl lg:text-5xl font-['Josefin_Sans']"
          >
            About work in <br />
            Builders
          </h1>

          <p
            data-reveal="bottom"
            className="max-w-md text-sm text-white/60 md:text-base font-['Josefin_Sans']"
          >
            We bring architectural visions to life through innovative design,
            quality construction and thoughtful execution.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProjectsHero;
