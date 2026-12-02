// import { useState } from "react";
// import { ArrowUpRight } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import BG from "../assets/images/cta-bg.jpeg";


const subjects = [
  "Architectural design",
  "Building construction",
  "Interior design",
  "Project management",
  "Other",
];

const fieldClass =
  "w-full border-b border-black/10 bg-transparent pb-2 text-base font-medium text-slate-900 outline-none transition-colors placeholder:text-slate-900/40 focus:border-[#016CCF] font-['Josefin_Sans']";
const labelClass = "text-xs text-[#40403E]/70 font-['Josefin_Sans']";

const ContactHero = () => {
  const root = useReveal();
  // const [sent, setSent] = useState(false);

  // const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();
  //   const data = Object.fromEntries(new FormData(e.currentTarget));
  //   console.log(data); // TODO: send to your backend / email service
  //   setSent(true);
  //   e.currentTarget.reset();
  // };

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-[#0B1220] px-6 py-12 md:px-12 md:py-25 lg:px-16"
    >
      <img
        src={BG}
        alt=""
        aria-hidden
        className="absolute inset-0 size-full object-cover opacity-20"
      />

      <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <div
          data-reveal="left"
          className="flex flex-col justify-end gap-6 lg:order-1"
        >
          <h2 className="text-4xl font-normal text-white md:text-6xl font-['Josefin_Sans']">
            Contact us!
          </h2>
          <p className="max-w-md text-sm text-white/60 md:text-base font-['Josefin_Sans']">
            Tell us about your project and our team will get back to you.
          </p>

          <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:gap-16">
            <div className="flex flex-col gap-1 font-['Josefin_Sans']">
              <span className="text-sm text-white/50">Phone number</span>
              <a
                href="tel:+2348022672593"
                className="text-base text-white transition-colors hover:text-[#016CCF] md:text-lg"
              >
                +234 802 267 2593
              </a>
            </div>
            <div className="flex flex-col gap-1 font-['Josefin_Sans']">
              <span className="text-sm text-white/50">Email address</span>
              <a
                href="mailto:toolsandtechniquesservicesltd@gmail.com"
                className="break-all text-base text-white transition-colors hover:text-[#016CCF] md:text-lg"
              >
                toolsandtechniquesservicesltd@gmail.com
              </a>
            </div>
          </div>
        </div>

        <form
          data-reveal="right"
          // onSubmit={onSubmit}
          className="flex flex-col gap-8 rounded-3xl bg-white p-6 md:p-10 lg:order-2"
        >
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className={labelClass}>
                Full name
              </label>
              <input
                id="name"
                name="name"
                required
                placeholder="John Carter"
                className={fieldClass}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className={labelClass}>
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="example@email.com"
                className={fieldClass}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="phone" className={labelClass}>
                Phone number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+234 000 000 0000"
                className={fieldClass}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="subject" className={labelClass}>
                Subject
              </label>
              <select
                id="subject"
                name="subject"
                defaultValue={subjects[0]}
                className={`${fieldClass} cursor-pointer`}
              >
                {subjects.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className={labelClass}>
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={3}
              placeholder="Write your message here..."
              className={`${fieldClass} resize-none`}
            />
          </div>

          {/* <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="cursor-pointer rounded-3xl bg-[#016CCF] px-6 py-2.5 text-white transition-colors hover:bg-[#0158a8] font-['Josefin_Sans']"
            >
              Receive the call
            </button>
            <span className="flex size-10 items-center justify-center rounded-full bg-[#016CCF] text-white">
              <ArrowUpRight className="size-4" />
            </span>
            {sent && (
              <p
                role="status"
                className="text-sm text-[#016CCF] font-['Josefin_Sans']"
              >
                Thanks! We'll be in touch soon.
              </p>
            )}
          </div> */}
        </form>
      </div>
    </section>
  );
};

export default ContactHero;
