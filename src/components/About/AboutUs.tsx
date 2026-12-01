import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useReveal } from "@/hooks/useReveal";
import BG from "../../assets/images/cta-bg.jpeg";

const AboutUs = () => {
    const root = useReveal();
  return (
    <section
      ref={root}
      className="bg-[#F0F2F4]"
    >
      <div className="relative flex min-h-[320px] items-end overflow-hidden md:min-h-[400px] lg:min-h-[500px]">
        <img
          src={BG}
          alt=""
          aria-hidden
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-black/10" />

        <div className="relative flex w-full flex-col items-start justify-between gap-6 p-6 md:flex-row md:items-end md:p-10 lg:p-12">
          <h2
            data-reveal="left"
            className="max-w-xl text-3xl font-normal leading-tight text-white md:text-5xl font-['Josefin_Sans']"
          >
            An exceptional quality <br className="hidden md:block" />
            that can't be beaten
          </h2>

          <div data-reveal="right" className="flex items-center gap-3">
            <Link
              to="/contact"
              className="rounded-3xl bg-[#016CCF] px-5 py-2 text-white transition-colors hover:bg-[#0158a8] font-['Josefin_Sans']"
            >
              Get in touch
            </Link>

            <Link
              to="/contact"
              className="group flex items-center gap-2 text-white font-['Josefin_Sans']"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-[#016CCF] transition-colors group-hover:bg-[#0158a8]">
                <ArrowUpRight className="size-4" />
              </span>
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
