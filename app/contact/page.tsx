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

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setEmail(params.get("email") ?? "");
  }, []);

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
              Tell us about your company and what you need. We&apos;ll route the request to
              your inbox workflow instead of sending people into a scheduling widget.
            </p>
          </div>

          <form
            action="https://formsubmit.co/support@ctrltower.org"
            method="POST"
            className="max-w-4xl mx-auto border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8"
          >
            <input type="hidden" name="_subject" value="New Ctrl Tower demo request" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_next" value="https://ctrltower.org/contact?submitted=1" />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-white/45">
                  Work email
                </label>
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="h-14 min-h-[56px] w-full appearance-none border border-white/10 bg-transparent px-4 text-white outline-none transition-colors placeholder:text-white/28 focus:border-white/25"
                  placeholder="you@company.com"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-white/45">
                  Company
                </label>
                <input
                  type="text"
                  name="company"
                  value={company}
                  onChange={(event) => setCompany(event.target.value)}
                  className="h-14 min-h-[56px] w-full appearance-none border border-white/10 bg-transparent px-4 text-white outline-none transition-colors placeholder:text-white/28 focus:border-white/25"
                  placeholder="Company name"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-white/45">
                  Team size
                </label>
                <select
                  name="team_size"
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
                <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-white/45">
                  Website
                </label>
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                  className="h-14 min-h-[56px] w-full appearance-none border border-white/10 bg-transparent px-4 text-white outline-none transition-colors placeholder:text-white/28 focus:border-white/25"
                  placeholder="company.com"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-white/45">
                  Frameworks <span className="normal-case tracking-normal text-white/30">(optional)</span>
                </label>
                <input
                  type="text"
                  name="frameworks"
                  value={frameworks}
                  onChange={(event) => setFrameworks(event.target.value)}
                  className="h-14 min-h-[56px] w-full appearance-none border border-white/10 bg-transparent px-4 text-white outline-none transition-colors placeholder:text-white/28 focus:border-white/25"
                  placeholder="SOC 2, ISO 27001, HIPAA, GDPR, PCI DSS..."
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-white/45">
                  What are you trying to solve?
                </label>
                <textarea
                  name="notes"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  rows={5}
                  className="w-full border border-white/10 bg-transparent px-4 py-3 text-white outline-none transition-colors placeholder:text-white/28 focus:border-white/25"
                  placeholder="Tell us about your security goals."
                />
              </div>
            </div>

            <div className="mt-6 flex justify-center border-t border-white/[0.08] pt-6">
              <button
                type="submit"
                className="inline-flex h-14 items-center justify-center border border-white bg-white px-8 text-[14px] font-medium text-ink transition-all hover:border-accent1 hover:bg-accent1"
              >
                Request a demo
              </button>
            </div>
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
