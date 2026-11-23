"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";


export default function Contact() {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [frameworks, setFrameworks] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");
  const [submitStatus, setSubmitStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setEmail(params.get("email") ?? "");
    setNotes(params.get("notes") ?? "");
  }, []);

  async function handleDemoRequest(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitStatus("submitting");

    try {
      const response = await fetch("https://formsubmit.co/ajax/support@ctrltower.org", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          _subject: "New Ctrl Tower demo request",
          _captcha: "false",
          _template: "table",
          _url: window.location.href.split("?")[0],
          email,
          company,
          team_size: teamSize,
          website,
          agent_locations: frameworks,
          notes,
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to submit demo request");
      }

      setSubmitStatus("success");
      setCompany("");
      setTeamSize("");
      setFrameworks("");
      setNotes("");
      setWebsite("");
    } catch {
      setSubmitStatus("error");
    }
  }

  return (
    <main className="min-h-screen relative bg-ink">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grad-radial-accent opacity-30" />
      <Navbar />
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-white mb-6">
              Request a demo
            </h1>
            <p className="text-xl sm:text-2xl text-white max-w-3xl mx-auto leading-relaxed">
              Tell us about your company and what keeps you up at night about agents.
            </p>
          </div>

          <form
            onSubmit={handleDemoRequest}
            className="max-w-4xl mx-auto border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="mb-2 block text-[15px] text-white/45">
                  Work email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="h-14 min-h-[56px] w-full appearance-none border border-white/10 bg-transparent px-4 text-white outline-none transition-colors placeholder:text-white/28 focus:border-white/25"
                  placeholder="you@company.com"
                />
              </div>

              <div>
                <label className="mb-2 block text-[15px] text-white/45">
                  Company
                </label>
                <input
                  type="text"
                  name="company"
                  required
                  value={company}
                  onChange={(event) => setCompany(event.target.value)}
                  className="h-14 min-h-[56px] w-full appearance-none border border-white/10 bg-transparent px-4 text-white outline-none transition-colors placeholder:text-white/28 focus:border-white/25"
                  placeholder="Company name"
                />
              </div>

              <div>
                <label className="mb-2 block text-[15px] text-white/45">
                  Team size
                </label>
                <select
                  name="team_size"
                  required
                  value={teamSize}
                  onChange={(event) => setTeamSize(event.target.value)}
                  className="h-14 min-h-[56px] w-full appearance-none border border-white/10 bg-ink px-4 text-white outline-none transition-colors focus:border-white/25"
                >
                  <option value="" disabled>Select range</option>
                  <option value="1–10">1–10</option>
                  <option value="11–50">11–50</option>
                  <option value="51–200">51–200</option>
                  <option value="201–1,000">201–1,000</option>
                  <option value="1,000+">1,000+</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-[15px] text-white/45">
                  Website
                </label>
                <input
                  type="text"
                  name="website"
                  required
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                  className="h-14 min-h-[56px] w-full appearance-none border border-white/10 bg-transparent px-4 text-white outline-none transition-colors placeholder:text-white/28 focus:border-white/25"
                  placeholder="company.com"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-[15px] text-white/45">
                  Where do you suspect agents live in your environment? <span className="normal-case tracking-normal text-white/30">(optional)</span>
                </label>
                <input
                  type="text"
                  name="frameworks"
                  value={frameworks}
                  onChange={(event) => setFrameworks(event.target.value)}
                  className="h-14 min-h-[56px] w-full appearance-none border border-white/10 bg-transparent px-4 text-white outline-none transition-colors placeholder:text-white/28 focus:border-white/25"
                  placeholder="Personal devices, unapproved LLMs, MCP servers..."
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-[15px] text-white/45">
                  What is your biggest worry about AI and agentic activity in your environment?
                </label>
                <textarea
                  name="notes"
                  required
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  rows={5}
                  placeholder="I'm worried my agent will..."
                  className="w-full border border-white/10 bg-transparent px-4 py-3 text-white outline-none transition-colors placeholder:text-white/28 focus:border-white/25"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-center border-t border-white/[0.08] pt-6">
              <button
                type="submit"
                disabled={submitStatus === "submitting"}
                className="inline-flex h-14 items-center justify-center border border-white bg-white px-8 text-[14px] font-medium text-ink transition-all hover:border-accent1 hover:bg-accent1"
              >
                {submitStatus === "submitting" ? "Submitting..." : "Request a demo"}
              </button>
            </div>

            {submitStatus === "success" && (
              <p className="mt-5 border border-accent1/25 bg-accent1/10 px-4 py-3 text-center text-sm text-white">
                Thanks. Your demo request was submitted, and we&apos;ll follow up soon.
              </p>
            )}

            {submitStatus === "error" && (
              <p className="mt-5 border border-red-400/25 bg-red-400/10 px-4 py-3 text-center text-sm text-white">
                Something went wrong. Please email support@ctrltower.org and we&apos;ll get back to you.
              </p>
            )}
          </form>

          <div className="mt-12 text-center">
              <p className="text-white mb-4">
                Or contact us directly at{" "}
              <a href="mailto:support@ctrltower.org" className="font-medium text-white hover:underline">
                  support@ctrltower.org
                </a>
              </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
