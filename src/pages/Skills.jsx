
import PageHeader from "../components/common/PageHeader";
import SkillCard from "../components/carts/SkillCard";

import { skillGroups } from "../data/skillData";

function Skills() {
  return (
    <section className="container-page section-pad">

      <PageHeader
        eyebrow="What I work with"
        title={
          <>
            Technical <span className="blue-text">Skills.</span>
          </>
        }
        description="Technologies and tools I use for web development."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

        {skillGroups.map((group) => (
          <SkillCard
            key={group.title}
            title={group.title}
            items={group.items}
          />
        ))}

      </div>

    </section>
  );
}

export default Skills;
