import FAQ from "@/components/About/FAQ";
import OurOffices from "@/components/Contact/OurOffices";
import ContactHero from "@/components/ContactHero";
import Seo from "@/components/Seo";

const Contact = () => {
  return (
    <>
      <Seo
        title="Contact | Tools and Techniques Services Ltd"
        description="Get in touch with us for any inquiries or support."
        path="/contact"
      />
      <ContactHero />
      <OurOffices />
      <FAQ />
    </>
  );
}

export default Contact;
