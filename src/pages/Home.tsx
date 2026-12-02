import AboutUsCTA from "@/components/Home/AboutUsCTA";
import Banner from "@/components/Home/Banner";
import GetQuoteCTA from "@/components/Home/GetQuoteCTA";
import ProjectsSection from "@/components/Home/ProjectsSection";
import ServicesSection from "@/components/Home/ServicesSection";
import Testimonials from "@/components/Home/Testimonials";
import WhyChooseUs from "@/components/Home/WhyChooseUs";
import Seo from "@/components/Seo";

const Home = () => {
  return (
    <>
      <Seo
        title="Home | Tools and Techniques Services Ltd"
        description="Welcome to our homepage"
        path="/"
      />
      <Banner />
      <AboutUsCTA />
      <ServicesSection />
      <WhyChooseUs />
      <ProjectsSection />
      <Testimonials />
      <GetQuoteCTA />
    </>
  );
}

export default Home;
