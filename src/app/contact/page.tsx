"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-5xl">
        {submitted ? (
          <div className="text-center space-y-6 bg-white rounded-3xl shadow-2xl p-12">
            <div className="w-20 h-20 mx-auto bg-[#04d442] rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-[#012a38]">
              Message Sent!
            </h2>
            <p className="text-gray-600 text-lg">
              We've received your inquiry and will get back to you within 3 business days.
            </p>
            <p className="text-sm text-gray-400">Redirecting to home...</p>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-5">
            {/* Left Sidebar - Gradient Panel */}
            <div className="lg:col-span-2 bg-[#012a38] p-8 lg:p-10 text-white flex flex-col justify-between">
              <div>
                {/* Back Button */}
                <button
                  onClick={() => router.push("/")}
                  className="flex items-center gap-2 text-white/80 hover:text-white transition mb-8 group"
                >
                  <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  <span className="font-medium">Back to Home</span>
                </button>

                {/* Logo & Title */}
                <div className="mb-8">
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6 border border-white/20">
                    <Image 
                      src="/assets/website-title.PNG" 
                      alt="Syeta Labs" 
                      width={48} 
                      height={48} 
                      className="object-contain"
                    />
                  </div>
                  <h1 className="text-3xl font-bold mb-3">Let's Build Something Amazing</h1>
                  <p className="text-white/70 text-lg leading-relaxed">
                    Have a project in mind? We'd love to hear about it. Fill out the form and we'll get back to you shortly.
                  </p>
                </div>

                {/* Contact Info */}
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <span className="text-white/80">contact@syetalabs.org</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <span className="text-white/80">Response within 3 business days</span>
                  </div>
                </div>
              </div>

              {/* Bottom decorative element */}
              <div className="hidden lg:block mt-8">
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-white/30"></div>
                  <div className="w-2 h-2 rounded-full bg-white/50"></div>
                  <div className="w-2 h-2 rounded-full bg-white/70"></div>
                </div>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="lg:col-span-3 p-8 lg:p-10">
              <div className="mb-8">
                <p className="text-sm uppercase tracking-widest text-[#04d442] font-semibold mb-2">Contact Form</p>
                <h2 className="text-2xl font-bold text-[#012a38]">Tell us about your project</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700">
                      Full Name <span className="text-[#04d442]">*</span>
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3.5 border-2 border-gray-100 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:border-[#04d442] text-gray-900 placeholder-gray-400 transition-all"
                      placeholder="John Doe"
                    />
                  </div>

                  {/* Email Address */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700">
                      Email Address <span className="text-[#04d442]">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3.5 border-2 border-gray-100 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:border-[#04d442] text-gray-900 placeholder-gray-400 transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                {/* Subject / Inquiry Type */}
                <div className="space-y-2">
                  <label htmlFor="inquiryType" className="block text-sm font-semibold text-gray-700">
                    Subject / Inquiry Type <span className="text-[#04d442]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="inquiryType"
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3.5 border-2 border-gray-100 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:border-[#04d442] text-gray-900 font-medium transition-all appearance-none cursor-pointer"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Business / Partnerships">Business / Partnerships</option>
                      <option value="Support">Support</option>
                      <option value="Feedback">Feedback</option>
                      <option value="Feature Request">Feature Request</option>
                      <option value="Other">Other</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500">Choose the best fit so we route you faster.</p>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700">
                    Message <span className="text-[#04d442]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    maxLength={1000}
                    className="w-full px-4 py-3.5 border-2 border-gray-100 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:border-[#04d442] resize-none text-gray-900 placeholder-gray-400 transition-all"
                    placeholder="Tell us about your project, goals, and timeline..."
                  />
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-400 flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      Your details are kept private
                    </span>
                    <span className={`font-medium ${formData.message.length > 900 ? 'text-orange-500' : 'text-gray-400'}`}>
                      {formData.message.length}/1000
                    </span>
                  </div>
                </div>

                {/* Submit Buttons */}
                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-[#04d442] text-white font-semibold py-4 rounded-xl hover:bg-[#03c03a] transition-all disabled:opacity-50 shadow-lg flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => router.push("/")}
                    className="px-8 py-4 border-2 border-gray-200 text-gray-600 font-semibold rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
