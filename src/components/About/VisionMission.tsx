import { useReveal } from "@/hooks/useReveal";

const statements = [
  {
    label: "Our vision",
    heading: (
      <>
        Our vision is to achieve performance{" "}
        <span className="text-[#016CCF]">excellence</span>
      </>
    ),
    text: "“To Achieve Performance Excellence and Create Standards”",
  },
  {
    label: "Our mission",
    heading: (
      <>
        Our mission is to deliver dependable{" "}
        <span className="text-[#016CCF]">service</span>
      </>
    ),
    text: "“To provide dependable services in response to changing needs and to provide value addition in all our endeavors as well as maintaining high standards of quality”",
  },
  {
    label: "Our quality",
    heading: (
      <>
        Our quality is built around your{" "}
        <span className="text-[#016CCF]">goals</span>
      </>
    ),
    text: "“We endeavor to understand and fulfill our customers’ need and provide responsible solution. We support our customers in achieving their overall goal”.",
  },
];

const VisionMission = () => {
  const root = useReveal();

  return (
    <section
      ref={root}
      className="bg-[#F0F2F4] px-6 md:px-12 lg:px-16 py-10 md:py-20 flex flex-col gap-12 md:gap-20"
    >
      {statements.map((s) => (
        <div
          key={s.label}
          className="flex flex-col gap-4 border-b border-black/10 pb-12 last:border-0 last:pb-0 md:flex-row md:items-start md:justify-between md:pb-20"
        >
          <p
            data-reveal="left"
            className="text-xs uppercase tracking-widest text-[#40403E] font-['Josefin_Sans'] md:w-1/3"
          >
            {s.label}
          </p>

          <div data-reveal="right" className="flex flex-col gap-4 justify-between ">
            <h2 className="max-w-xl text-3xl md:text-5xl font-normal leading-tight text-slate-900 font-['Josefin_Sans']">
              {s.heading}
            </h2>
            <p className="max-w-2xl text-base md:text-lg text-[#40403E] font-['Josefin_Sans']">
              {s.text}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default VisionMission;
