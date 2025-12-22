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
      // TODO: Replace with your actual form submission endpoint
      // Example: await fetch("/api/contact", { method: "POST", body: JSON.stringify(formData) })
      console.log("Form submitted:", formData);

      setSubmitted(true);
      setTimeout(() => {
        router.push("/");
      }, 2000);
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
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
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-2xl bg-[#e9f6f0] flex items-center justify-center text-[#244853] font-bold">★</div>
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
