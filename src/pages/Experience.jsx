
import PageHeader from "../components/common/PageHeader";
import TimelineItem from "../components/carts/TimelineItem";

import {
experience,
  education
} from "../data/expreienceData";

function Experience() {
  return (
    <section className="container-page section-pad">

      <PageHeader
        eyebrow="My Journey"
        title={
          <>
            Experience & <span className="blue-text">Education.</span>
          </>
        }
        description="My professional internship and academic background."
      />

      <div className="grid gap-14 lg:grid-cols-2">

        {/* EXPERIENCE */}

        <div>

          <h2 className="mb-7 text-2xl font-black">
            Work Experience
          </h2>

          {experience.map((item) => (
            <TimelineItem
              key={item.id || item.company || item.organization}
              item={item}
              kind="work"
            />
          ))}

        </div>

        {/* EDUCATION */}

        <div>

          <h2 className="mb-7 text-2xl font-black">
            Education
          </h2>

          {education.map((item) => (
            <TimelineItem
              key={item.qualification}
              item={item}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default Experience;
