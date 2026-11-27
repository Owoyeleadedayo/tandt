import { useReveal } from "@/hooks/useReveal";
import a1 from "../../assets/images/expert.jpg"; // your avatars
import a2 from "../../assets/images/expert.jpg";
import a3 from "../../assets/images/expert.jpg";

const testimonials = [
  {
    name: "Chinedu Okafor",
    location: "Lagos, Nigeria",
    avatar: a1,
    text: "The team delivered exceptional results and paid attention to every detail. Their professionalism and commitment to quality made the entire experience smooth and stress-free.",
  },
  {
    name: "Adebayo Adewale",
    location: "Abuja, Nigeria",
    avatar: a2,
    text: "From planning to execution, everything was handled with great care. They understood our vision and transformed our ideas into a beautiful, functional space.",
  },
  {
    name: "Amaka Nwosu",
    location: "Port Harcourt, Nigeria",
    avatar: a3,
    text: "I was impressed by their expertise, communication and dedication to quality. The project was handled professionally, and the final result exceeded our expectations.",
  },
];

const Testimonials = () => {
  const root = useReveal();

  return (
    <section
      ref={root}
      className="bg-[#F0F2F4] px-6 md:px-12 lg:px-16 pt-10 md:pt-16 flex flex-col gap-8 md:gap-12"
    >
      <div data-reveal="left" className="flex flex-col gap-2">
        <p className="text-xs uppercase tracking-widest text-[#40403E] font-['Josefin_Sans']">
          Testimonials
        </p>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-normal text-black font-['Josefin_Sans']">
          Words from our <span className="text-[#016CCF]">clients</span>
        </h2>
      </div>

      <div
        data-reveal-group
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {testimonials.map((t) => (
          <article
            key={t.name}
            className="flex flex-col gap-5 rounded-3xl bg-white p-6 md:p-8"
          >
            <div className="flex items-center gap-3">
              <img
                src={t.avatar}
                alt={t.name}
                className="size-12 rounded-full object-cover"
              />
              <div>
                <h3 className="text-lg font-medium text-black font-['Josefin_Sans']">
                  {t.name}
                </h3>
                <p className="text-sm text-[#40403E] font-['Josefin_Sans']">
                  {t.location}
                </p>
              </div>
            </div>

            <p className="text-sm md:text-base text-[#40403E] leading-relaxed font-['Josefin_Sans']">
              {t.text}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
