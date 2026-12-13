import {
  ArrowRight,
  Mail,
  Code2,
  BriefcaseBusiness,
  GraduationCap,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import { Link } from "react-router-dom";

import { personalData } from "../data/personalData";
import { projects } from "../data/projectsData";

import ProjectCard from "../components/carts/ProjectCart";

function Home() {
  return (
    <>
      {/* HERO SECTION */}

      <section className="overflow-hidden bg-gradient-to-br from-white to-blue-50">
        <div className="container-page grid min-h-[600px] items-center gap-12 py-12 lg:grid-cols-2 lg:py-16">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-green-100 bg-green-50 px-4 py-2 text-sm font-bold text-green-700">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Open to opportunities
            </div>

            <p className="eyebrow mb-4">Hello, I'm</p>

            <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-7xl">
              Dhruv
              <br />
              <span className="blue-text">Dobariya.</span>
            </h1>

            <h2 className="mt-5 text-2xl font-bold text-slate-700 sm:text-3xl">
              {personalData.role}
            </h2>

            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-500">
              {personalData.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/projects" className="btn-primary">
                Explore Projects
                <ArrowRight size={18} />
              </Link>

              <Link to="/contact" className="btn-outline">
                <Mail size={17} />
                Contact Me
              </Link>
            </div>

            <div className="mt-8 flex gap-5 text-slate-500">
              <a
                href={personalData.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub size={22} />
              </a>

              <a
                href={personalData.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={22} />
              </a>
            </div>
          </div>

          {/* PROFILE IMAGE */}

          <div className="relative mx-auto w-full max-w-[380px] sm:max-w-[400px]">
            <div className="absolute inset-5 rounded-full bg-blue-200/70 blur-3xl" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border-8 border-white bg-slate-100 shadow-2xl">
              <img
                src="/images/profile.jpeg"
                alt="Dhruv Dobariya"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="absolute -bottom-4 -left-4 rounded-2xl border border-slate-100 bg-white p-3.5 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Code2 />
                </div>

                <div>
                  <h3 className="font-bold">MERN Stack</h3>
                  <p className="text-xs text-slate-500">Web Development</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS */}

      <section className="container-page grid grid-cols-2 gap-4 py-16 md:grid-cols-4">
        {[
          {
            icon: BriefcaseBusiness,
            value: "2",
            label: "Featured Projects",
          },
          {
            icon: GraduationCap,
            value: "MCA",
            label: "Currently Pursuing",
          },
          {
            icon: Code2,
            value: "2026",
            label: "Internship",
          },
          {
            icon: Mail,
            value: "Open",
            label: "For Opportunities",
          },
        ].map(({ icon: Icon, value, label }) => (
          <div key={label} className="card flex items-center gap-3 p-5">
            <span className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Icon size={22} />
            </span>

            <div>
              <h3 className="text-xl font-black">{value}</h3>
              <p className="text-xs text-slate-500">{label}</p>
            </div>
          </div>
        ))}
      </section>

      {/* FEATURED PROJECTS */}

      <section className="container-page section-pad border-t border-slate-100">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-3">Selected Work</p>

            <h2 className="text-4xl font-black">Featured Projects</h2>
          </div>

          <Link to="/projects" className="font-bold text-blue-600">
            View All Projects →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;
