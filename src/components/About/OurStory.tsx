import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useReveal } from "@/hooks/useReveal";

const stats = [
  { label: "Team member", value: 7 },
  { label: "Successful project", value: 15 },
];

const OurStory = () => {
  const root = useReveal(); 

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 2,
          ease: "power2.out",
          snap: { val: 1 },
          onUpdate: () => {
            el.textContent = String(counter.val);
          },
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="bg-[#F0F2F4] px-6 md:px-12 lg:px-16 py-10 md:py-20"
    >
      <div className="flex flex-col gap-16">
        <div className="flex flex-col w-full gap-10">
          <div className="flex w-full justify-between items-between">
            <div data-reveal="left" className="flex flex-col gap-3">
              <p className="text-xs uppercase tracking-widest text-[#40403E] font-['Josefin_Sans']">
                Our story
              </p>
              <h2 className="text-3xl md:text-5xl font-normal leading-tight text-slate-900 font-['Josefin_Sans']">
                An exceptional <span className="text-[#016CCF]">quality</span>
                <br className="hidden md:block" /> that can’t be beaten
              </h2>
            </div>
            <div data-reveal="right" className="flex flex-col gap-4">
              <p className="max-w-lg text-base text-[#40403E] font-['Josefin_Sans']">
                TOOLS AND TECHNIQUES SERVICES LTD is an architectural design,
                building construction, construction management, interior design,
                and sustainable real estate development firm with core objective
                of making HOME OWNERSHIP a reality to many in a most
                cost-effective and distinct manner. We provide solutions in
                construction with the use of cutting-edge technology, highly
                skilled and experienced professionals with special interest in
                innovative ideals in deigns, construction, and investment.
              </p>
            </div>
          </div>
          <div data-reveal="down" className="flex items-center">
            <p className="text-lg text-[#40403E] font-['Josefin_Sans']">
              TOOLS AND TECHNIQUES SERVICES LTD (RC 1125072), incorporated 2013
              and registered with co-operate affairs commission. The core
              principle of the company is to provide creative solutions outside
              the box. This is achieved by applying innovative approaches to
              design and construction as opposed to conventional thinking.
              Through design and implementation of such solutions, TOOLS AND
              TECHNIQUES SERVICES LTD ultimate goal is to change the skyline in
              and around the immediate environment, while keeping an eye on our
              carbon footprint and the end-less possibilities of renewable
              energy. (C.A.C) in 2013, we have strategically develop trusted
              technical, financial, and legal partnership to deliver the best
              property development services, facilities management services, and
              construction management services to several homeowners, home
              buyers, real estate investors with a few proposed, on-going and
              completed projects in our portfolio. With all her years of
              accumulated experience in consulting, development, and
              construction, TOOLS AND TECHNIQUES SERVICES LTD is poised to
              tackle the seemingly insurmountable as regards the built
              environment, and showcase her talent by making her products stand
              out and speak for themselves.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-between">
          <div data-reveal-group className="flex flex-col gap-8">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-2">
                <p className="text-sm uppercase tracking-widest text-[#40403E]/70 font-['Josefin_Sans']">
                  {s.label}
                </p>
                <p className="text-5xl md:text-7xl font-light text-slate-900 font-['Josefin_Sans']">
                  <span data-count={s.value}>0</span>
                  <span className="text-[#016CCF]">+</span>
                </p>
              </div>
            ))}
          </div>

          <div data-reveal="right" className="flex flex-col gap-6">
            <p className="max-w-lg text-base text-[#40403E] font-['Josefin_Sans']">
              We bring together experienced professionals and innovative ideas
              to deliver exceptional architectural and construction solutions
              tailored to every client's needs.
            </p>
            <p className="max-w-lg text-base text-[#40403E] font-['Josefin_Sans']">
              From initial planning to project completion, we focus on quality,
              creativity and precision to create functional spaces that stand
              the test of time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
