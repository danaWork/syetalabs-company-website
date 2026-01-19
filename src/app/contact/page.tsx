"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";
import Image from "next/image";

type FormData = {
  fullName: string;
  email: string;
  inquiryType: string;
  message: string;
};

export default function ContactPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    inquiryType: "General Inquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to submit");

      setSubmitted(true);
      setTimeout(() => {
        router.push("/");
      }, 2000);
    } catch (error) {
      console.error("Submission error:", error);
      alert("There was an issue sending your message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Announcement banner */}
      {/* <div
        role="status"
        aria-live="polite"
        className="bg-red-100 text-red-900 border-b border-red-300 shadow-sm"
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-xl flex items-center gap-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="w-10 h-10 text-red-700 drop-shadow-sm flex-shrink-0"
            aria-hidden="true"
            fill="currentColor"
          >
            <path d="M12 21C10.22 21 8.47991 20.4722 6.99987 19.4832C5.51983 18.4943 4.36628 17.0887 3.68509 15.4442C3.0039 13.7996 2.82567 11.99 3.17294 10.2442C3.5202 8.49836 4.37737 6.89472 5.63604 5.63604C6.89472 4.37737 8.49836 3.5202 10.2442 3.17294C11.99 2.82567 13.7996 3.0039 15.4442 3.68509C17.0887 4.36628 18.4943 5.51983 19.4832 6.99987C20.4722 8.47991 21 10.22 21 12C21 14.387 20.0518 16.6761 18.364 18.364C16.6761 20.0518 14.387 21 12 21ZM12 4.5C10.5166 4.5 9.0666 4.93987 7.83323 5.76398C6.59986 6.58809 5.63856 7.75943 5.07091 9.12988C4.50325 10.5003 4.35473 12.0083 4.64411 13.4632C4.9335 14.918 5.64781 16.2544 6.6967 17.3033C7.7456 18.3522 9.08197 19.0665 10.5368 19.3559C11.9917 19.6453 13.4997 19.4968 14.8701 18.9291C16.2406 18.3614 17.4119 17.4001 18.236 16.1668C19.0601 14.9334 19.5 13.4834 19.5 12C19.5 10.0109 18.7098 8.10323 17.3033 6.6967C15.8968 5.29018 13.9891 4.5 12 4.5Z" />
            <path d="M12 13C11.8019 12.9974 11.6126 12.9176 11.4725 12.7775C11.3324 12.6374 11.2526 12.4481 11.25 12.25V8.75C11.25 8.55109 11.329 8.36032 11.4697 8.21967C11.6103 8.07902 11.8011 8 12 8C12.1989 8 12.3897 8.07902 12.5303 8.21967C12.671 8.36032 12.75 8.55109 12.75 8.75V12.25C12.7474 12.4481 12.6676 12.6374 12.5275 12.7775C12.3874 12.9176 12.1981 12.9974 12 13Z" />
            <path d="M12 16C11.8019 15.9974 11.6126 15.9176 11.4725 15.7775C11.3324 15.6374 11.2526 15.4481 11.25 15.25V14.75C11.25 14.5511 11.329 14.3603 11.4697 14.2197C11.6103 14.079 11.8011 14 12 14C12.1989 14 12.3897 14.079 12.5303 14.2197C12.671 14.3603 12.75 14.5511 12.75 14.75V15.25C12.7474 15.4481 12.6676 15.6374 12.5275 15.7775C12.3874 15.9176 12.1981 15.9974 12 16Z" />
          </svg>
          <p className="font-semibold">
            <span className="font-semibold">Heads up:</span> Our contact form is under development.
            Please use the floating contact button on the right corner for now.
          </p>
        </div>
      </div> */}

      {/* Header with back button */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-[#244853]">Lets Get Started!</h1>
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 text-[#244853] hover:opacity-70 transition font-medium"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="currentColor"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" strokeWidth="2" stroke="currentColor" fill="none" />
            </svg>
            Back to Home
          </button>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {submitted ? (
          <div className="text-center space-y-4">
            <div className="text-5xl mb-4">✓</div>
            <h2 className="text-2xl font-bold text-[#244853]">Thank you!</h2>
            <p className="text-gray-600">
              We've received your inquiry and will get back to you soon.
            </p>
            <p className="text-sm text-gray-500">Redirecting to home...</p>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 lg:p-10 space-y-6">
            <div className="flex items-start gap-4">
              <div className="h-14 w-14 rounded-2xl bg-[#e9f6f0] flex items-center justify-center overflow-hidden p-2">
                <Image src="/assets/website-title.PNG" alt="Syeta Labs" width={56} height={56} className="object-contain" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.12em] text-[#244853] font-semibold mb-1">Contact Syeta Labs</p>
                <h2 className="text-2xl font-bold text-[#0f1f26]">Tell us about your project</h2>
                <p className="text-sm text-gray-600 mt-1">We typically respond within 3 business days.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <label htmlFor="fullName" className="block text-sm font-bold text-[#244853]">Full Name *</label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#244853] focus:border-transparent text-gray-900 placeholder-gray-500 shadow-sm"
                    placeholder="Your full name"
                  />
                </div>

                {/* Email Address */}
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-bold text-[#244853]">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#244853] focus:border-transparent text-gray-900 placeholder-gray-500 shadow-sm"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              {/* Subject / Inquiry Type */}
              <div className="space-y-2">
                <label
                  htmlFor="inquiryType"
                  className="block text-sm font-bold text-[#244853]"
                >
                  Subject / Inquiry Type *
                </label>
                <select
                  id="inquiryType"
                  name="inquiryType"
                  value={formData.inquiryType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#244853] focus:border-transparent text-gray-900 font-medium shadow-sm"
                >
                  <option value="General Inquiry" className="text-gray-900">General Inquiry</option>
                  <option value="Business / Partnerships" className="text-gray-900">Business / Partnerships</option>
                  <option value="Support" className="text-gray-900">Support</option>
                  <option value="Feedback" className="text-gray-900">Feedback</option>
                  <option value="Feature Request" className="text-gray-900">Feature Request</option>
                  <option value="Other" className="text-gray-900">Other</option>
                </select>
                <p className="text-xs text-gray-500">Choose the best fit so we route you faster.</p>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="block text-sm font-bold text-[#244853]">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#244853] focus:border-transparent resize-none text-gray-900 placeholder-gray-500 shadow-sm"
                  placeholder="Tell us more about your inquiry..."
                />
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>We keep your details private.</span>
                  <span>{formData.message.length}/1000</span>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex gap-4 flex-col sm:flex-row">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-[#244853] text-white font-semibold py-3 rounded-xl hover:opacity-90 transition disabled:opacity-50 shadow-md"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
                <Button
                  variant="secondary"
                  onClick={() => router.push("/")}
                  style={{ flex: 1, padding: "12px 24px" }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
