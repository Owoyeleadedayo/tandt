import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import officeBg from "../../assets/images/office-bg.jpg";

const offices = [
  {
    city: "Ikeja, Lagos",
    image: officeBg,
    location:
      "2nd Floor Dalian Plaza, 43 Orishe Street, Awolowo Way, Ikeja, Lagos",
    email: "toolsandtechniquesservicesltd@gmail.com",
    phone: "+234 802 267 2593",
  },
  // Add more offices here
];

const OurOffices = () => {
  const root = useReveal();
  const [active, setActive] = useState(0);
  const office = offices[active];

  return (
    <section
      ref={root}
      className="bg-[#F0F2F4] px-6 md:px-12 lg:px-16 py-10 md:py-20 flex flex-col gap-10 md:gap-14"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">
        {/* Image card */}
        <div
          data-reveal="left"
          className="relative h-[320px] overflow-hidden rounded-3xl md:h-[420px]"
        >
          {offices.map((o, i) => (
            <img
              key={o.city}
              src={o.image}
              alt={i === active ? o.city : ""}
              aria-hidden={i !== active}
              className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${
                i === active ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
          <h3 className="absolute bottom-5 left-5 right-5 text-2xl font-light text-white md:bottom-8 md:left-8 md:text-4xl font-['Josefin_Sans']">
            {office.city}
          </h3>
        </div>

        {/* Heading + list */}
        <div data-reveal="right" className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className="text-xs uppercase tracking-widest text-[#40403E] font-['Josefin_Sans']">
              Our offices
            </p>
            <h2 className="text-3xl md:text-5xl font-normal leading-tight text-slate-900 font-['Josefin_Sans']">
              Visit our office <br className="hidden md:block" />
              in <span className="text-[#016CCF]">Lagos</span>
            </h2>
          </div>

          <ul className="flex flex-col gap-4">
            {offices.map((o, i) => (
              <li key={o.city}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className={`cursor-pointer text-base font-medium transition-colors font-['Josefin_Sans'] ${
                    i === active
                      ? "text-[#016CCF]"
                      : "text-[#40403E] hover:text-[#016CCF]"
                  }`}
                >
                  {o.city}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Details row */}
      <div
        data-reveal-group
        className="grid grid-cols-1 gap-6 border-t border-black/10 pt-8 sm:grid-cols-3"
      >
        <div className="flex flex-col gap-1 font-['Josefin_Sans']">
          <span className="text-xs uppercase tracking-widest text-[#40403E]/70">
            Location
          </span>
          <span className="text-base font-medium text-slate-900">
            {office.location}
          </span>
        </div>
        <div className="flex flex-col gap-1 font-['Josefin_Sans']">
          <span className="text-xs uppercase tracking-widest text-[#40403E]/70">
            Email address
          </span>
          <a
            href={`mailto:${office.email}`}
            className="break-all text-base font-medium text-slate-900 transition-colors hover:text-[#016CCF]"
          >
            {office.email}
          </a>
        </div>
        <div className="flex flex-col gap-1 font-['Josefin_Sans']">
          <span className="text-xs uppercase tracking-widest text-[#40403E]/70">
            Phone number
          </span>
          <a
            href={`tel:${office.phone.replace(/\s/g, "")}`}
            className="text-base font-medium text-slate-900 transition-colors hover:text-[#016CCF]"
          >
            {office.phone}
          </a>
        </div>
      </div>
    </section>
  );
};

export default OurOffices;
