import { useState } from "react";
import { Plus } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const faqs = [
  {
    q: "How many years of experience does Tools and Techniques have?",
    a: "We were incorporated in 2013 and have built up years of experience in consulting, development and construction.",
  },
  {
    q: "How big is your team of contractors?",
    a: "Replace this with your real answer about your team and contractors.",
  },
  {
    q: "What services do you offer?",
    a: "We offer architectural design, building construction, construction management, interior design and sustainable real estate development.",
  },
  {
    q: "Do you have case studies of past successful projects?",
    a: "Replace this with your real answer. You can link to your Projects page here.",
  },
];

const FAQ = () => {
  const root = useReveal();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      ref={root}
      className="bg-[#F0F2F4] px-6 md:px-12 lg:px-16 pb-10 md:pb-20 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16"
    >
      <div data-reveal="left" className="flex flex-col gap-3">
        <p className="text-xs uppercase tracking-widest text-[#40403E] font-['Josefin_Sans']">
          FAQs
        </p>
        <h2 className="text-3xl md:text-5xl font-normal leading-tight text-slate-900 font-['Josefin_Sans']">
          Frequently asked <br className="hidden md:block" />
          <span className="text-[#016CCF]">questions</span>
        </h2>
      </div>

      <div data-reveal="right" className="flex flex-col">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="border-b border-black/10">
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-btn-${i}`}
                  className="flex w-full cursor-pointer items-start gap-5 py-6 text-left"
                >
                  <span className="pt-1 text-sm text-[#016CCF] font-['Josefin_Sans']">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-lg md:text-xl text-slate-900 font-['Josefin_Sans']">
                    {f.q}
                  </span>
                  <Plus
                    className={`mt-1 size-5 shrink-0 text-[#016CCF] transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>
              </h3>

              <div
                id={`faq-panel-${i}`}
                role="region"
                aria-labelledby={`faq-btn-${i}`}
                className={`grid transition-all duration-300 ease-out ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pb-6 pl-9 pr-8 text-sm md:text-base text-[#40403E] font-['Josefin_Sans']">
                    {f.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FAQ;
