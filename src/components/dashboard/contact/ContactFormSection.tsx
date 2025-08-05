'use client'

import React, { useState } from 'react'
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa6'

const ContactUs = () => {

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await res.json();
      console.log('API response:', result); // 👈 Add this line

      if (res.ok) {
        alert('Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
      } else {
        alert(`Something went wrong: ${result.error || 'Unknown error'}`);
      }
    } catch (err) {
      console.error('Fetch error:', err);
      alert('Error sending message.');
    }
  };

  
  return (
    <section className="bg-white py-16 px-4 lg:px-16 flex justify-center">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl w-full">
        {/* Left - Form */}
        <div className="bg-[#00252D] text-white p-8 rounded-xl shadow-md flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-6">
            Contact <span className="text-[#00993E]">us</span>
          </h2>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <input
            name="name"
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-white focus:outline-none py-2"
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-white focus:outline-none py-2"
          />
          <textarea
            name="message"
            placeholder="Message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-white focus:outline-none py-2 resize-none"
          />
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200"
          >
            Submit
          </button>
        </form>
        </div>

        {/* Right - Map & Info */}
        <div className="flex flex-col justify-between space-y-6">
          <div className="w-full h-[400px] border border-gray-300 rounded-xl overflow-hidden">
            <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63293.76060114284!2d80.31658076372396!3d7.480703539963352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae3398ab06be8b9%3A0x1f90e4e71e885052!2sKurunegala!5e0!3m2!1sen!2slk!4v1753787446827!5m2!1sen!2slk"
            className="w-full h-[400px] border-0 rounded-xl"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Kurunegala Map"
            />
          </div>

          <div className="flex space-x-4 text-lg text-black justify-end">
            <FaFacebookF />
            <FaTwitter />
            <FaInstagram />
            <FaYoutube />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-black">
            {[1, 2].map((_, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center space-x-2">
                  <FaMapMarkerAlt />
                  <span>Kurunegala, Sri Lanka</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaPhoneAlt />
                  <span>0372289635</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaEnvelope />
                  <span>syetalabs@gmail.com</span>
                </div>
              </div>
            ))}
          </div>


        </div>
      </div>
    </section>
  )
}

export default ContactUs
