
import { Download, FileText, CheckCircle2 } from "lucide-react";

import PageHeader from "../components/common/PageHeader";

function Resume() {
  const highlights = [
    "Full Stack Developer career objective",
    "Education and academic qualifications",
    "Webito Infotech internship experience",
    "Food Order Management System and Home Decor projects",
    "Technical and soft skills"
  ];

  return (
    <section className="container-page section-pad">

      <PageHeader
        eyebrow="My Resume"
        title={
          <>
            A closer look at my <span className="blue-text">Journey.</span>
          </>
        }
        description="Download my resume for a detailed overview of my profile."
      />

      <div className="card grid overflow-hidden lg:grid-cols-2">

        {/* LEFT SIDE */}

        <div className="p-8 sm:p-12">

          <div className="inline-flex rounded-2xl bg-blue-50 p-4 text-blue-600">
            <FileText size={32} />
          </div>

          <h2 className="mt-6 text-3xl font-black">
            Dhruv Dobariya
          </h2>

          <p className="mt-2 font-semibold text-blue-600">
            Full Stack Developer
          </p>

          <p className="mt-5 leading-7 text-slate-500">
            Download my resume to explore my education,
            internship, projects and technical skills.
          </p>

          <a
            href="/resume/Dhruv-Dobariya-Resume.pdf"
            download
            className="btn-primary mt-7"
          >
            <Download size={18} />
            Download Resume PDF
          </a>

        </div>

        {/* RIGHT SIDE */}

        <div className="bg-slate-50 p-8 sm:p-12">

          <h3 className="text-xl font-black">
            What's Included
          </h3>

          <ul className="mt-6 grid gap-5">

            {highlights.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-sm leading-6 text-slate-600"
              >
                <CheckCircle2
                  className="shrink-0 text-blue-600"
                  size={19}
                />

                {item}
              </li>
            ))}

          </ul>

        </div>

      </div>

    </section>
  );
}

export default Resume;
