
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";
import { personalData } from "../../data/personalData";

function Footer() {
  return (
    <footer className="bg-slate-950 text-white">

      <div className="container-page grid gap-10 py-14 md:grid-cols-3">

        <div>
          <h2 className="text-2xl font-black">
            Dhruv Dobariya<span className="text-blue-400">.</span>
          </h2>

          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
            Full Stack Developer building practical web applications
            with modern technologies.
          </p>

          <div className="mt-5 flex gap-3">

            <a
              href={personalData.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-white/10 p-3 hover:bg-blue-600"
              aria-label="GitHub"
            >
              <FaGithub size={18} />
            </a>

            <a
              href={personalData.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-white/10 p-3 hover:bg-blue-600"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={18} />
            </a>

            <a
              href={`mailto:${personalData.email}`}
              className="rounded-full bg-white/10 p-3 hover:bg-blue-600"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>

          </div>
        </div>

        <div>
          <h3 className="font-bold">Quick Links</h3>

          <div className="mt-5 grid gap-3 text-sm text-slate-400">
            <Link to="/about">About</Link>
            <Link to="/skills">Skills</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/experience">Experience</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold">Contact Details</h3>

          <p className="mt-5 text-sm text-slate-400">
            {personalData.email}
          </p>

          <p className="mt-3 text-sm text-slate-400">
            {personalData.phone}
          </p>

          <Link
            to="/privacy"
            className="mt-5 block text-sm text-slate-400 hover:text-white"
          >
            Privacy Preferences
          </Link>
        </div>

      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col justify-between gap-3 py-5 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Dhruv Dobariya. All rights reserved.</p>
          <p>Designed and developed with React.js</p>
        </div>
      </div>

    </footer>
  );
}

export default Footer;
