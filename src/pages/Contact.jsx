
import { useState } from "react";

import {
  Mail,
  Phone,
  MapPin,
  Send
} from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

import PageHeader from "../components/common/PageHeader";
import { personalData } from "../data/personalData";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.message.trim()
    ) {
      setError("Please complete your name, email and message.");
      return;
    }

    const body = `
Name: ${form.name}
Email: ${form.email}

Message:
${form.message}
    `;

    const mailto = `mailto:${personalData.email}?subject=${encodeURIComponent(
      form.subject || "Portfolio Enquiry"
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;

    setError("");
  };

  return (
    <section className="container-page section-pad">

      <PageHeader
        eyebrow="Contact Me"
        title={
          <>
            Let's build something{" "}
            <span className="blue-text">Together.</span>
          </>
        }
        description="Have an opportunity, project idea or question? Send me a message."
      />

      <div className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr]">

        {/* CONTACT DETAILS */}

        <div className="rounded-3xl bg-slate-950 p-8 text-white">

          <h2 className="text-2xl font-black">
            Contact Details
          </h2>

          <p className="mt-3 leading-7 text-slate-400">
            You can contact me using the information below.
          </p>

          <div className="mt-9 grid gap-6">

            <div className="flex gap-4">
              <Mail className="text-blue-400" />
              <div>
                <p className="text-xs text-slate-400">Email</p>
                <p className="mt-1 font-semibold">
                  {personalData.email}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Phone className="text-blue-400" />
              <div>
                <p className="text-xs text-slate-400">Phone</p>
                <p className="mt-1 font-semibold">
                  {personalData.phone}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <MapPin className="text-blue-400" />
              <div>
                <p className="text-xs text-slate-400">Location</p>
                <p className="mt-1 font-semibold">
                  {personalData.location}
                </p>
              </div>
            </div>

          </div>

          <div className="mt-9 flex gap-4">

            <a
              href={personalData.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-full bg-white/10 p-3 hover:bg-blue-600"
            >
              <FaLinkedin size={20} />
            </a>

            <a
              href={personalData.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-full bg-white/10 p-3 hover:bg-blue-600"
            >
              <FaGithub size={20} />
            </a>

          </div>

        </div>

        {/* CONTACT FORM */}

        <form
          onSubmit={handleSubmit}
          className="card p-7 sm:p-9"
        >

          <h2 className="text-2xl font-black">
            Send a Message
          </h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-bold">
                Your Name
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Enter your name"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-bold">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Enter subject"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

          </div>

          <div className="mt-5">

            <label className="mb-2 block text-sm font-bold">
              Message
            </label>

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows="5"
              placeholder="Write your message..."
              className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
            />

          </div>

          {error && (
            <p className="mt-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <button type="submit" className="btn-primary mt-6">
            Send Message
            <Send size={17} />
          </button>

          <p className="mt-3 text-xs text-slate-400">
            Your default email application will open to send this message.
          </p>

        </form>

      </div>

    </section>
  );
}

export default Contact;
