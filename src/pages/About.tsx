import AboutUs from '@/components/About/AboutUs';
import FAQ from '@/components/About/FAQ';
import OurOffice from '@/components/About/OurOffice';
import OurStory from '@/components/About/OurStory';
import OurTeam from '@/components/About/OurTeam';
import OurValues from '@/components/About/OurValues';
import VisionMission from '@/components/About/VisionMission';

const About = () => {
  return (
    <>
        <AboutUs />
        <OurStory />
        <OurValues />
        <VisionMission />
        <OurOffice />
        <OurTeam />
        <FAQ />
    </>
  );
}

export default About;
