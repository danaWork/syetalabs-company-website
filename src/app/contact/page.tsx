"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";

type FormData = {
  fullName: string;
  email: string;
  inquiryType: string;
  message: string;
};

// The value is what reaches our inbox and Notion; the key matches ?topic= links on the site.
const TOPICS: Record<string, { value: string; hint: string }> = {
  remote: {
    value: "Remote team (any function)",
    hint: "Which function do you need (marketing, sales, support, data entry, recovery...), how many people, and from when?",
  },
  team: {
    value: "Hire a developer or team",
    hint: "What are you building, what roles do you need, and roughly for how long?",
  },
  build: {
    value: "Build a project for us",
    hint: "What should it do, who is it for, and is there a deadline?",
  },
  whatsapp: {
    value: "WhatsApp assistant pilot",
    hint: "What does your business do, and what do customers usually ask you on WhatsApp?",
  },
  finance: {
    value: "Finance or accounting team",
    hint: "What does your finance function look like today, and where do you need help?",
  },
  lendroots: {
    value: "LendRoots",
    hint: "Tell us a little about your lending business and how you manage loans today.",
  },
  crowdfunding: {
    value: "Crowdfunding platform",
    hint: "Who would run the platform, and what kind of campaigns do you have in mind?",
  },
  network: {
    value: "Careers and talent network",
    hint: "What do you do, how many years have you been at it, and how many hours a week could you give?",
  },
  other: {
    value: "Something else",
    hint: "Whatever it is, we're listening.",
  },
};

const fieldClass =
  "w-full rounded-md border border-line bg-[#fffdf8] px-4 py-3 text-ink placeholder-ink-soft/50 transition focus:border-ink focus:outline-none";

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    inquiryType: TOPICS.remote.value,
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Preselect the topic when someone arrives from a link like /contact?topic=whatsapp
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const topic = params.get("topic");
    const team = params.get("team");
    if (team) {
      setFormData((prev) => ({ ...prev, message: `We'd like a remote team with: ${team.slice(0, 600)}.\n\n` }));
    }
    if (topic && TOPICS[topic]) {
      setFormData((prev) => ({ ...prev, inquiryType: TOPICS[topic].value }));
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("Failed to submit");
      setSubmitted(true);
    } catch (err) {
      console.error("Submission error:", err);
      setError(
        "Sorry, that didn't go through. Please try again, or email contact@syetalabs.org directly."
      );
    } finally {
      setLoading(false);
    }
  };

  const hint =
    Object.values(TOPICS).find((t) => t.value === formData.inquiryType)?.hint ?? "";

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        {submitted ? (
          <div className="mx-auto max-w-xl py-10">
            <p className="text-5xl font-semibold tracking-tight text-moss">Thank you.</p>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Your message is with us. Our founder will reply within three
              working days, usually sooner.
            </p>
            <Link
              href="/"
              className="mt-8 inline-block rounded-full bg-ink px-6 py-3 font-medium text-paper transition hover:bg-moss"
            >
              Back to the home page
            </Link>
          </div>
        ) : (
          <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <div>
              <h1 className="text-4xl leading-tight font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
                Let&apos;s build your team.
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-ink-soft">
                Share a few details and our founder will get back to you
                with next steps, usually within three working days.
              </p>
              <dl className="mt-10 space-y-5 border-t border-line pt-6 text-[15px]">
                <div>
                  <dt className="text-ink-soft">Email</dt>
                  <dd>
                    <a href="mailto:contact@syetalabs.org" className="font-medium text-ink hover:text-moss">
                      contact@syetalabs.org
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-soft">Phone</dt>
                  <dd>
                    <a href="tel:+94113613377" className="font-medium text-ink hover:text-moss">
                      +94 11 361 3377
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-soft">Where we are</dt>
                  <dd className="font-medium text-ink">
                    Incubation Center, Faculty of Engineering, University of Peradeniya, Kandy
                  </dd>
                  <dd className="mt-1 text-ink-soft">Correspondence: No 41/4, Deiyannewela, Badulla</dd>
                </div>
              </dl>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-ink">
                    Your name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    value={formData.fullName}
                    onChange={handleChange}
                    className={fieldClass}
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={200}
                    value={formData.email}
                    onChange={handleChange}
                    className={fieldClass}
                    autoComplete="email"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inquiryType" className="mb-2 block text-sm font-medium text-ink">
                  What&apos;s it about?
                </label>
                <select
                  id="inquiryType"
                  name="inquiryType"
                  value={formData.inquiryType}
                  onChange={handleChange}
                  className={fieldClass}
                >
                  {Object.values(TOPICS).map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.value}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink">
                  Your message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  minLength={5}
                  maxLength={1000}
                  rows={7}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={hint}
                  className={`${fieldClass} resize-y`}
                />
                <p className="mt-2 text-right text-xs text-ink-soft">
                  {formData.message.length}/1000
                </p>
              </div>

              {error && (
                <p role="alert" className="rounded-md border border-clay/40 bg-clay/10 px-4 py-3 text-sm text-ink">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-full bg-ink px-7 py-3 font-medium text-paper transition hover:bg-moss disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send message"}
                </button>
                <p className="text-sm text-ink-soft">
                  We only use your details to reply.{" "}
                  <Link href="/privacy" className="underline underline-offset-2">
                    Privacy policy
                  </Link>
                </p>
              </div>
            </form>
          </div>
        )}
      </main>
    </>
  );
}
