"use client";
import { useState } from "react";
import Image from "next/image";

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  position: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "Sed rhoncus metus rutrum nunc posuere feugiat. Etiam porttitor placerat magna sit amet molestie. Sed molestie blandit odio",
    author: "John Smith",
    position: "Senior Developer",
    avatar: "/about_image_temp.jpg"
  },
  {
    id: 2,
    quote: "lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ac nisi nec leo facilisis tincidunt. Nulla facilisi.",
    author: "Sarah Johnson",
    position: "UX Designer",
    avatar: "/about_image_temp.jpg"
  },
  {
    id: 3,
    quote: "lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ac nisi nec leo facilisis tincidunt. Nulla facilisi.",
    author: "Michael Chen",
    position: "Product Manager",
    avatar: "/about_image_temp.jpg"
  }
];

export default function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="bg-white py-16 px-8 lg:px-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            Don't just take our word for it!
          </h2>
          <p className="text-gray-600">
            See what our employees from our team say about working with us.
          </p>
        </div>

        <div className="relative">
          {/* Navigation arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-12 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow duration-200 z-10"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-12 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow duration-200 z-10"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Testimonial Card */}
          <div className="bg-green-600 rounded-lg p-8 lg:p-12 text-center text-white relative">
            {/* Quote icon */}
            <div className="flex justify-center mb-4">
              <svg className="w-12 h-12 text-white opacity-20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
              </svg>
            </div>
            
            <blockquote className="text-lg lg:text-xl mb-8 leading-relaxed">
              {testimonials[currentTestimonial].quote}
            </blockquote>

            {/* Author avatars */}
            <div className="flex justify-center items-center space-x-4 mb-6">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={`relative w-12 h-12 rounded-full overflow-hidden border-2 transition-all duration-200 ${
                    index === currentTestimonial ? 'border-white scale-110' : 'border-transparent opacity-50'
                  }`}
                >
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    fill
                    className="object-cover"
                    quality={90}
                  />
                </div>
              ))}
            </div>

            <div>
              <h4 className="font-semibold text-lg">
                {testimonials[currentTestimonial].author}
              </h4>
              <p className="text-green-100">
                {testimonials[currentTestimonial].position}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
