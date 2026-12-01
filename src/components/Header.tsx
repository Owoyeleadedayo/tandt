import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Logo from "../assets/images/logo-rg.png";
import { NavLink } from "react-router-dom";

const links = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  // Entrance animation
  useGSAP(
    () => {
      gsap.fromTo(
        navRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 1.5, ease: "power3.inOut" },
      );
    },
    { scope: navRef },
  );

  // Background after scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on Escape, and when resizing up to desktop
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        ref={navRef}
        className={`fixed left-0 top-0 z-50 w-full transition-colors duration-300 ${
          scrolled ? "bg-black/90 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4 md:px-8 md:py-6 lg:px-24">
          <a href="/" aria-label="Home">
            <img
              src={Logo}
              alt="Logo"
              className="h-10 w-auto md:h-12 lg:h-14"
            />
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:block" aria-label="Main">
            <ul className="flex items-center gap-8">
              {links.map((l) => (
                <li key={l.label}>
                  <NavLink
                    to={l.to}
                    className="text-base lg:text-lg text-white transition-colors hover:text-[#016CCF] font-['Josefin_Sans']"
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex size-10 items-center justify-center text-white md:hidden"
          >
            <Menu className="size-6" />
          </button>
        </div>
      </header>

      {/* Overlay */}
      <div
        onClick={() => setOpen(false)}
        aria-hidden
        className={`fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Side drawer */}
      <aside
        id="mobile-menu"
        aria-hidden={!open}
        inert={!open}
        className={`fixed right-0 top-0 z-[70] flex h-dvh w-[80%] max-w-xs flex-col bg-[#0B1220] px-3 py-4 shadow-2xl transition-transform duration-300 ease-out md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <img src={Logo} alt="Logo" className="h-10 w-auto" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex size-10 items-center justify-center text-white"
          >
            <X className="size-6" />
          </button>
        </div>

        <nav className="mt-8" aria-label="Mobile">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.to}
                  onClick={() => setOpen(false)}
                  className="block border-b border-white/10 py-4 text-lg text-white transition-colors hover:text-[#016CCF] font-['Josefin_Sans']"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}

export default Header;
