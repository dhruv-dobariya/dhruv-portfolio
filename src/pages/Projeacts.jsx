
import PageHeader from "../components/common/PageHeader";
import ProjectCard from "../components/carts/ProjectCart";

import { projects } from "../data/projectsData";

function Projects() {
  return (
    <section className="container-page section-pad">

      <PageHeader
        eyebrow="My Work"
        title={
          <>
            Projects I've <span className="blue-text">Built.</span>
          </>
        }
        description="A selection of my full-stack development projects."
      />

      <div className="grid gap-7 lg:grid-cols-2">

        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}

      </div>

    </section>
  );
}

export default Projects;
