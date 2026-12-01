import { useReveal } from "@/hooks/useReveal";

type Member = { name: string; role: string; photo?: string };

const team: Member[] = [
  { name: "Bayo Adedipe", role: "Managing Partner / Lead Architect" },
  { name: "Bodun Adedipe", role: "Managing Partner / Director Admin" },
  { name: "Gabriel Akhagbenin", role: "Director Projects" },
  { name: "Seun Durojaiye", role: "Business Development Manager" },
  { name: "Dayo Akhiero", role: "Admin Manager / Head of Procurement" },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("");

const OurTeam = () => {
  const root = useReveal();

  return (
    <section
      ref={root}
      className="bg-[#F0F2F4] px-6 md:px-12 lg:px-16 py-10 md:py-20 flex flex-col gap-8 md:gap-12"
    >
      {/* Header */}
      <div data-reveal="left" className="flex flex-col gap-3">
        <p className="text-xs uppercase tracking-widest text-[#40403E] font-['Josefin_Sans']">
          Our team
        </p>
        <h2 className="text-3xl md:text-5xl font-normal leading-tight text-slate-900 font-['Josefin_Sans']">
          The amazing team <br className="hidden md:block" />
          behind <span className="text-[#016CCF]">Tools and Techniques</span>
        </h2>
      </div>

      {/* Cards */}
      <div
        data-reveal-group
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {team.map((m) => (
          <article
            key={m.name}
            className="group relative h-[320px] md:h-[400px] overflow-hidden rounded-3xl bg-slate-300"
          >
            {m.photo ? (
              <img
                src={m.photo}
                alt={m.name}
                className="absolute inset-0 size-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-[#016CCF]/15 text-6xl font-light text-[#016CCF] font-['Josefin_Sans']">
                {initials(m.name)}
              </div>
            )}

            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5 text-white font-['Josefin_Sans'] md:p-6">
              <span className="text-sm text-white/80">{m.role}</span>
              <h3 className="text-2xl font-light md:text-3xl">{m.name}</h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default OurTeam;
