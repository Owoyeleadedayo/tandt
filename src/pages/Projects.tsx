import Project from "@/components/Projects/Project";
import ProjectsHero from "@/components/Projects/ProjectsHero";
import Seo from "@/components/Seo";

const Projects = () => {
  return (
    <>
      <Seo
        title="Projects | Tools and Techniques Services Ltd"
        description="Completed and proposed projects across Lagos."
        path="/projects"
      />
      <ProjectsHero />
      <Project />
    </>
  );
};

export default Projects;
