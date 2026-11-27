import { Mail, MapPin, Phone } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden>
    <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z" />
  </svg>
);

const InstagramIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="size-5"
    aria-hidden
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

const Footer = () => {
  const root = useReveal();

  return (
    <footer
      ref={root}
      className="bg-[#0B1220] px-6 md:px-12 lg:px-16 pt-12 md:pt-16 pb-6"
    >
      <div
        data-reveal-group
        className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4"
      >
        {/* Brand */}
        <div className="flex flex-col gap-4 lg:col-span-2">
          <h3 className="text-lg md:text-xl font-bold uppercase text-white font-['Josefin_Sans']">
            Tools and Techniques{" "}
            <span className="text-[#016CCF]">Services Ltd</span>
          </h3>
          <p className="max-w-md text-sm md:text-base text-white/60 font-['Josefin_Sans']">
            Architectural design, building construction, interior design and
            sustainable real estate development, making home ownership a
            reality.
          </p>

          {/* Social */}
          <div className="mt-2 flex items-center gap-3">
            <a
              href="https://facebook.com/your-page"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex size-10 items-center justify-center rounded-full bg-[#1877F2] text-white transition-transform hover:scale-110"
            >
              <FacebookIcon />
            </a>
            <a
              href="https://instagram.com/your-page"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex size-10 items-center justify-center rounded-full bg-linear-to-tr from-[#FEDA75] via-[#D62976] to-[#4F5BD5] text-white transition-transform hover:scale-110"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold uppercase tracking-widest text-white font-['Josefin_Sans']">
            Quick Links
          </h4>
          <ul className="flex flex-col gap-2">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="text-sm md:text-base text-white/60 transition-colors hover:text-[#016CCF] font-['Josefin_Sans']"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold uppercase tracking-widest text-white font-['Josefin_Sans']">
            Contact
          </h4>
          <ul className="flex flex-col gap-3 text-sm md:text-base text-white/60 font-['Josefin_Sans']">
            <li className="flex items-start gap-2">
              <MapPin className="mt-1 size-4 shrink-0 text-[#016CCF]" />
              Your office address here
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 shrink-0 text-[#016CCF]" />
              +234 000 000 0000
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 shrink-0 text-[#016CCF]" />
              info@yourcompany.com
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs md:text-sm text-white/50 font-['Josefin_Sans']">
        © {new Date().getFullYear()} Tools and Techniques Services Ltd. All
        rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
