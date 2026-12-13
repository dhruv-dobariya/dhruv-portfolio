
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

function ProjectCard({ project }) {
  return (
    <div className="card overflow-hidden transition hover:-translate-y-1 hover:shadow-xl">

      <div className="aspect-video w-full overflow-hidden border-b border-slate-100 bg-slate-100">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover object-top transition duration-300 hover:scale-105"
        />
      </div>

      <div className="p-6">

        <p className="eyebrow">
          {project.type}
        </p>

        <h3 className="mt-2 text-2xl font-bold">
          {project.title}
        </h3>

        <p className="mt-3 leading-7 text-slate-500">
          {project.description}
        </p>

        <ul className="mt-4 space-y-2 text-sm text-slate-600">
          {project.details.map((detail) => (
            <li key={detail}>✓ {detail}</li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex gap-5">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm font-bold hover:text-blue-600"
          >
            <FaGithub size={17} /> GitHub
          </a>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm font-bold text-blue-600"
            >
              <ExternalLink size={17} /> Live Demo
            </a>
          )}
        </div>

      </div>
    </div>
  );
}

export default ProjectCard;
