import { ArrowUpRight } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import ctaBg from "../../assets/images/cta-bg.jpeg";

const GetQuoteCTA = () => {
  const root = useReveal();

  return (
    <section ref={root} className="bg-[#F0F2F4] px-6 md:px-12 lg:px-16 py-16 ">
      <div className="relative overflow-hidden rounded-3xl bg-[#0B1220] px-6 py-12 md:px-12">
        <img
          src={ctaBg}
          alt=""
          aria-hidden
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0B1220]/60" />

        <div className="relative flex max-w-xl flex-col items-start gap-5">
          <p
            data-reveal="bottom"
            className="text-xs uppercase tracking-widest text-white/60 font-['Josefin_Sans']"
          >
            Get in touch
          </p>

          <h2
            data-reveal="bottom"
            className="text-3xl md:text-4xl lg:text-5xl font-normal leading-tight text-white font-['Josefin_Sans']"
          >
            Time to take action? <br />
            Get a quote today.
          </h2>

          <p className="max-w-md text-sm md:text-base text-white/60 font-['Josefin_Sans']">
            Have a project in mind? Let's discuss your ideas and create
            something exceptional together. Get in touch with our team to get
            started.
          </p>

          <div className="mt-3 flex items-center gap-2">
            <button className="bg-[#016CCF] text-white px-5 py-2 rounded-3xl font-['Josefin_Sans'] cursor-pointer hover:bg-[#0158a8] transition-colors">
              Get a free quote
            </button>
            <button
              aria-label="Get a free quote"
              className="flex size-10 items-center justify-center rounded-full bg-[#016CCF] text-white cursor-pointer hover:bg-[#0158a8] transition-colors"
            >
              <ArrowUpRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetQuoteCTA;
