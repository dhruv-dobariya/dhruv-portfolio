
import { Target, Lightbulb, Code2 } from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import { personalData } from "../data/personalData";

function About() {
  return (
    <section className="container-page section-pad">

      <PageHeader
        eyebrow="Get to know me"
        title={
          <>
            A little about <span className="blue-text">myself.</span>
          </>
        }
        description="My background, interests and journey as a developer."
      />

      <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">

        {/* PROFILE */}

        <div className="card flex min-h-[400px] items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100 p-8">

          <div className="text-center">

            <img
              src="/images/profile.jpeg"
              alt="Dhruv Dobariya"
              className="mx-auto h-52 w-52 rounded-full border-4 border-white object-cover object-top shadow-xl"
            />

            <h2 className="mt-5 text-2xl font-black">
              {personalData.name}
            </h2>

            <p className="mt-2 text-slate-500">
              {personalData.role}
            </p>

          </div>

        </div>

        {/* ABOUT CONTENT */}

        <div>

          <p className="text-lg leading-8 text-slate-600">
            {personalData.summary}
          </p>

          <p className="mt-5 leading-8 text-slate-600">
            {personalData.objective}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">

            {[
              {
                icon: Target,
                title: "Career Focus",
                text: "Full Stack Web Application Development."
              },
              {
                icon: Lightbulb,
                title: "Learning Mindset",
                text: "Continuously improving technical expertise."
              },
              {
                icon: Code2,
                title: "Development",
                text: "REST APIs, frontend interfaces and databases."
              }
            ].map(({ icon: Icon, title, text }) => (

              <div key={title} className="card p-5">

                <Icon className="text-blue-600" size={25} />

                <h3 className="mt-3 font-bold">{title}</h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {text}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
