import { ExternalLink, MapPin } from "lucide-react";

function TimelineItem({ item, kind = "experience" }) {
  const isWork = kind === "work";
  const orgName = isWork ? item.company || item.organization : item.institute;
  const heading = isWork ? item.role || item.title : item.qualification;
  const durationText = item.duration || item.period;

  return (
    <div className="relative border-l-2 border-blue-100 pb-10 pl-8">
      <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-4 border-white bg-blue-600 ring-2 ring-blue-100" />

      <div className="card p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="eyebrow">{orgName}</p>
          {item.website && (
            <a
              href={item.website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline"
            >
              Visit Website <ExternalLink size={13} />
            </a>
          )}
        </div>

        <h3 className="mt-2 text-xl font-bold text-slate-900">{heading}</h3>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          {durationText && (
            <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
              {durationText}
            </span>
          )}
          {item.type && (
            <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              {item.type}
            </span>
          )}
          {isWork && item.location && (
            <span className="inline-flex items-center gap-1 text-xs text-slate-500">
              <MapPin size={12} /> {item.location}
            </span>
          )}
        </div>

        {isWork ? (
          <>
            {item.description && (
              <p className="mt-4 text-sm leading-6 text-slate-600">
                {item.description}
              </p>
            )}

            {item.points?.length > 0 && (
              <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
                {item.points.map((point) => (
                  <li key={point}>• {point}</li>
                ))}
              </ul>
            )}

            {item.technologies?.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </>
        ) : (
          <p className="mt-3 text-sm text-slate-500">
            {item.result ? `${item.result} · ` : ""}
            {item.location}
          </p>
        )}
      </div>
    </div>
  );
}

export default TimelineItem;
