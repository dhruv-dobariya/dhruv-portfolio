import {
  Code2,
  Globe,
  Database,
  Wrench,
  Sparkles,
  Users,
  Cpu,
  Terminal,
  Lightbulb,
  Clock,
  Handshake,
  Plug,
  Send,
  Braces,
} from "lucide-react";
import {
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaJs,
} from "react-icons/fa";
import {
  SiC,
  SiCplusplus,
  SiTailwindcss,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiPostman,
} from "react-icons/si";

const categoryConfig = {
  "Programming Languages": {
    icon: Code2,
    style: "bg-blue-50 text-blue-600",
  },
  "Web Technologies": {
    icon: Globe,
    style: "bg-indigo-50 text-indigo-600",
  },
  Databases: {
    icon: Database,
    style: "bg-emerald-50 text-emerald-600",
  },
  "Tools & Platforms": {
    icon: Wrench,
    style: "bg-amber-50 text-amber-600",
  },
  "Additional Interests": {
    icon: Sparkles,
    style: "bg-purple-50 text-purple-600",
  },
  "Soft Skills": {
    icon: Users,
    style: "bg-sky-50 text-sky-600",
  },
};

const skillIconMap = {
  c: { icon: SiC, color: "text-blue-600" },
  "c++": { icon: SiCplusplus, color: "text-indigo-600" },
  javascript: { icon: FaJs, color: "text-amber-500" },
  ecmascript: { icon: Braces, color: "text-yellow-600" },
  html5: { icon: FaHtml5, color: "text-orange-600" },
  css3: { icon: FaCss3Alt, color: "text-blue-600" },
  bootstrap: { icon: FaBootstrap, color: "text-purple-600" },
  tailwind: { icon: SiTailwindcss, color: "text-sky-500" },
  "tailwind css": { icon: SiTailwindcss, color: "text-sky-500" },
  "react.js": { icon: FaReact, color: "text-cyan-500" },
  "node.js": { icon: FaNodeJs, color: "text-emerald-600" },
  "express.js": { icon: SiExpress, color: "text-slate-700" },
  mysql: { icon: SiMysql, color: "text-blue-700" },
  mongodb: { icon: SiMongodb, color: "text-emerald-600" },
  git: { icon: FaGitAlt, color: "text-orange-600" },
  github: { icon: FaGithub, color: "text-slate-800" },
  "rest api": { icon: Plug, color: "text-indigo-600" },
  postman: { icon: SiPostman, color: "text-orange-500" },
  llms: { icon: Cpu, color: "text-purple-600" },
  mcp: { icon: Terminal, color: "text-violet-600" },
  "problem solving": { icon: Lightbulb, color: "text-amber-500" },
  "time management": { icon: Clock, color: "text-blue-600" },
  "team collaboration": { icon: Handshake, color: "text-emerald-600" },
};

function SkillCard({ title, items }) {
  const category = categoryConfig[title] || {
    icon: Code2,
    style: "bg-blue-50 text-blue-600",
  };
  const CategoryIcon = category.icon;

  return (
    <div className="card p-6 transition hover:-translate-y-1 hover:shadow-xl">
      <div className={`mb-5 inline-flex rounded-xl p-3 ${category.style}`}>
        <CategoryIcon size={24} />
      </div>

      <h3 className="text-xl font-bold text-slate-900">{title}</h3>

      <div className="mt-5 flex flex-wrap gap-2">
        {items.map((item) => {
          const matched = skillIconMap[item.toLowerCase()];
          const ItemIcon = matched?.icon || Send;
          const iconColor = matched?.color || "text-blue-600";

          return (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50/50"
            >
              <ItemIcon className={`shrink-0 ${iconColor}`} size={15} />
              <span>{item}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default SkillCard;
