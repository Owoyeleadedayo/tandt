import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import building from "../../assets/images/wu.jpg";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const items = [
  {
    title: "Why choose us?",
    desc: "We bring together expertise, creativity and precision to deliver exceptional architectural and construction solutions. Every project is guided by our commitment to quality and excellence.",
  },
  {
    title: "What to expect?",
    desc: "Expect a professional and collaborative experience, from initial planning to final delivery. We keep communication clear and every detail carefully considered.",
  },
  {
    title: "What we deliver",
    desc: "We deliver functional designs, quality construction and lasting results. Our focus is on creating spaces that combine durability, practicality and modern aesthetics.",
  },
];

export default function WhyChooseUs() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const els = gsap.utils.toArray<HTMLElement>(".wcu-item");
      const step = () => els[1].offsetTop - els[0].offsetTop;
      const distance = () => step() * (els.length - 1);

      gsap.set(els, { opacity: 0.3 });
      gsap.set(els[0], { opacity: 1 });
      let current = 0;

      gsap.to(track.current, {
        y: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const i = Math.round(self.progress * (els.length - 1));
            if (i !== current) {
              gsap.to(els[current], { opacity: 0.3, duration: 0.3 });
              gsap.to(els[i], { opacity: 1, duration: 0.3 });
              current = i;
            }
          },
        },
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="h-dvh bg-[#F0F2F4] px-6 md:px-12 lg:px-16 overflow-hidden md:mt-10"
    >
      <div className="flex h-full flex-col justify-center gap-6 md:grid md:grid-cols-2 md:gap-10 md:items-center">
        <div className="order-1 md:order-2">
          <img
            src={building}
            alt="Modern building facade"
            className="h-[35vh] md:h-[80vh] w-full object-cover rounded-md"
          />
        </div>

        <div className="order-2 md:order-1 relative h-[28vh] md:h-full overflow-hidden">
          <div ref={track} className="md:pt-[10vh]">
            {items.map((item) => (
              <div
                key={item.title}
                className="wcu-item h-[28vh] md:h-[35vh] border-l-2 border-black pl-4 md:pl-10"
              >
                <h3 className="text-lg md:text-2xl font-bold uppercase font-['Josefin_Sans'] text-black">
                  {item.title}
                </h3>
                <p className="mt-2 md:mt-3 max-w-md text-sm md:text-lg text-[#40403E] font-['Josefin_Sans']">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
