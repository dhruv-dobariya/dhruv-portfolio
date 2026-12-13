
import { useState } from "react";

import { ShieldCheck } from "lucide-react";

import PageHeader from "../components/common/PageHeader";

function Privacy() {
  const [settings, setSettings] = useState({
    publicProfile: true,
    recruiterContact: true,
    analytics: false
  });

  const toggleSetting = (key) => {
    setSettings((current) => ({
      ...current,
      [key]: !current[key]
    }));
  };

  const options = [
    {
      key: "publicProfile",
      title: "Show My Portfolio Publicly",
      description: "Allow visitors to view the information published on this portfolio."
    },
    {
      key: "recruiterContact",
      title: "Allow Recruiter Contact",
      description: "Display the contact details provided on this website."
    },
    {
      key: "analytics",
      title: "Allow Analytics",
      description: "Enable optional anonymous usage measurement."
    }
  ];

  return (
    <section className="container-page section-pad">

      <PageHeader
        eyebrow="Privacy Preferences"
        title={
          <>
            Your Privacy <span className="blue-text">Matters.</span>
          </>
        }
        description="Manage your portfolio privacy preferences."
      />

      <div className="card max-w-3xl p-7 sm:p-9">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
            <ShieldCheck size={25} />
          </div>

          <div>
            <h2 className="text-xl font-black">
              Privacy Settings
            </h2>

            <p className="text-sm text-slate-500">
              Choose your preferences
            </p>
          </div>

        </div>

        <div className="mt-7 divide-y divide-slate-100">

          {options.map((option) => (

            <div
              key={option.key}
              className="flex items-center justify-between gap-5 py-5"
            >

              <div>

                <h3 className="font-bold">
                  {option.title}
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  {option.description}
                </p>

              </div>

              <button
                type="button"
                onClick={() => toggleSetting(option.key)}
                aria-pressed={settings[option.key]}
                className={`relative h-7 w-12 shrink-0 rounded-full transition ${
                  settings[option.key]
                    ? "bg-blue-600"
                    : "bg-slate-300"
                }`}
              >

                <span
                  className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${
                    settings[option.key]
                      ? "left-6"
                      : "left-1"
                  }`}
                />

              </button>

            </div>

          ))}

        </div>

        <p className="mt-5 text-xs text-slate-400">
          These are demonstration controls stored in page state.
          They do not currently change website visibility or analytics.
        </p>

      </div>

    </section>
  );
}

export default Privacy;
