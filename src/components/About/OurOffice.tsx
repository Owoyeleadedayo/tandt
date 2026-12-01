import { ArrowUpRight, MapPin } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import officeBg from "../../assets/images/office-bg.jpg"; // your image

const address = [
  "2nd Floor Dalian Plaza, 43 Orishe Street,",
  "Awolowo Way, Ikeja,",
  "Lagos State, Nigeria.",
];

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Dalian Plaza, 43 Orishe Street, Awolowo Way, Ikeja, Lagos, Nigeria",
)}`;

const OurOffice = () => {
  const root = useReveal();

  return (
    <section
      ref={root}
      className="bg-[#F0F2F4]"
    >
      <div className="relative flex min-h-[520px] items-center overflow-hidden p-4 md:min-h-[560px] md:p-10">
        <img
          src={officeBg}
          alt=""
          aria-hidden
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />

        <div
          data-reveal="left"
          className="relative flex w-full max-w-md flex-col gap-6 rounded-3xl bg-white p-6 md:p-10"
        >
          <p className="text-xs uppercase tracking-widest text-[#40403E] font-['Josefin_Sans']">
            Our office
          </p>

          <h2 className="text-3xl md:text-4xl font-normal leading-tight text-slate-900 font-['Josefin_Sans']">
            Visit our <span className="text-[#016CCF]">office</span>
            <br className="hidden md:block" /> in Lagos
          </h2>

          <div className="flex flex-col gap-3">
            <h3 className="flex items-center gap-2 text-xl md:text-2xl font-normal text-slate-900 font-['Josefin_Sans']">
              <MapPin className="size-5 text-[#016CCF]" />
              Ikeja, Lagos
            </h3>
            <address className="not-italic text-sm md:text-base leading-relaxed text-[#40403E] font-['Josefin_Sans']">
              {address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="group flex w-fit items-center gap-2 text-sm font-medium text-black font-['Josefin_Sans']"
          >
            <span className="flex size-10 items-center justify-center rounded-full bg-[#016CCF] text-white transition-colors group-hover:bg-[#0158a8]">
              <ArrowUpRight className="size-4" />
            </span>
            Get directions
          </a>
        </div>
      </div>
    </section>
  );
};

export default OurOffice;
