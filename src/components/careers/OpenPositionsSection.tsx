"use client";
import { useState } from "react";

export default function OpenPositionsSection() {
  const [activeFilter, setActiveFilter] = useState("all");

  const positions = [
    {
      id: 1,
      title: "Full-Stack Developers",
      type: "Full time",
      location: "Remote",
      experience: "2+ years",
      category: "engineering",
      description: "lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ac nisi nec leo facilisis tincidunt. Nulla facilisi. Due to growing workload, we are looking for experienced and talented Full-Stack Developers to join our fast-paced engineering team. You will work closely with Product Design and Marketing to enhance existing and upcoming product features.",
      tags: ["React", "Node.js", "TypeScript", "MongoDB"]
    },
    {
      id: 2,
      title: "Application developer (react native)",
      type: "Full time", 
      location: "Remote",
      experience: "3+ years",
      category: "engineering",
      description: "lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ac nisi nec leo facilisis tincidunt. Nulla facilisi. Due to growing workload, we are looking for experienced and talented Application Developers (React Native) to join our fast-paced engineering team and work on exciting mobile app development projects.",
      tags: ["React Native", "iOS", "Android", "JavaScript"]
    },
    {
      id: 3,
      title: "Senior Product designer",
      type: "Full time",
      location: "Remote", 
      experience: "5+ years",
      category: "design",
      description: "lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ac nisi nec leo facilisis tincidunt. Nulla facilisi. We are looking for a Senior Product Designer to lead our design efforts and create exceptional user experiences across our products.",
      tags: ["UI/UX", "Figma", "Design Systems", "User Research"]
    },
    {
      id: 4,
      title: "Product Manager",
      type: "Full time",
      location: "Remote",
      experience: "4+ years", 
      category: "product",
      description: "lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ac nisi nec leo facilisis tincidunt. Nulla facilisi.",
      tags: ["Product Strategy", "Agile", "Roadmapping", "Analytics"]
    },
    {
      id: 5,
      title: "Product Owner",
      type: "Full time",
      location: "Remote",
      experience: "3+ years",
      category: "product",
      description: "lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ac nisi nec leo facilisis tincidunt. Nulla facilisi. We're excited to PO help available from all different industries this year strong. Based from job abstract and development a value and to improve your Digital",
      tags: ["Scrum", "Backlog Management", "Stakeholder Management"]
    },
    {
      id: 6,
      title: "Frontend Developer",
      type: "Full time",
      location: "Remote",
      experience: "3+ years",
      category: "engineering",
      description: "We are looking for a skilled Frontend Developer to create amazing user interfaces and enhance user experiences across our web applications.",
      tags: ["React", "Vue.js", "CSS", "JavaScript"]
    },
    {
      id: 7,
      title: "Backend Developer",
      type: "Full time",
      location: "Remote",
      experience: "4+ years",
      category: "engineering",
      description: "Join our backend team to build scalable and robust server-side applications that power our products.",
      tags: ["Node.js", "Python", "PostgreSQL", "AWS"]
    },
    {
      id: 8,
      title: "UX Designer",
      type: "Full time",
      location: "Remote",
      experience: "2+ years",
      category: "design",
      description: "Help us create intuitive and user-friendly designs that delight our customers and improve their experience.",
      tags: ["User Research", "Wireframing", "Prototyping", "Figma"]
    },
    {
      id: 9,
      title: "UI Designer",
      type: "Full time",
      location: "Remote",
      experience: "2+ years",
      category: "design",
      description: "Create beautiful and functional user interfaces that align with our brand and design system.",
      tags: ["Visual Design", "Design Systems", "Figma", "Adobe Creative Suite"]
    },
    {
      id: 10,
      title: "Marketing Manager",
      type: "Full time",
      location: "Remote",
      experience: "3+ years",
      category: "marketing",
      description: "Lead our marketing efforts and help grow our brand presence across multiple channels.",
      tags: ["Digital Marketing", "Content Strategy", "Analytics", "SEO"]
    },
    {
      id: 11,
      title: "Content Marketing Specialist",
      type: "Full time",
      location: "Remote",
      experience: "2+ years",
      category: "marketing",
      description: "Create compelling content that engages our audience and drives business growth.",
      tags: ["Content Creation", "Copywriting", "Social Media", "SEO"]
    }
  ];

  // Filter positions based on active filter
  const filteredPositions = activeFilter === "all" 
    ? positions 
    : positions.filter(position => position.category === activeFilter);

  // Count positions by category
  const getCategoryCount = (category: string) => {
    if (category === "all") return positions.length;
    return positions.filter(position => position.category === category).length;
  };

  const filterButtons = [
    { id: "all", label: "All Positions", count: getCategoryCount("all") },
    { id: "engineering", label: "Engineering", count: getCategoryCount("engineering") },
    { id: "design", label: "Design", count: getCategoryCount("design") },
    { id: "product", label: "Product", count: getCategoryCount("product") },
    { id: "marketing", label: "Marketing", count: getCategoryCount("marketing") }
  ];

  return (
    <section className="bg-white py-16 px-8 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            We have <span className="text-green-600">{getCategoryCount("all")} open positions</span> now!
          </h2>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filterButtons.map((button) => (
            <button
              key={button.id}
              onClick={() => setActiveFilter(button.id)}
              className={`px-6 py-2 rounded-full font-medium transition-colors duration-200 ${
                activeFilter === button.id
                  ? "bg-green-600 text-white hover:bg-green-700"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {button.label} ({button.count})
            </button>
          ))}
        </div>

        {/* Job listings */}
        <div className="space-y-6">
          {filteredPositions.map((position) => (
            <div key={position.id} className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow duration-200">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <h3 className="text-xl font-semibold text-gray-800">
                      {position.title}
                    </h3>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                      {position.type}
                    </span>
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                      {position.location}
                    </span>
                    <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                      {position.experience}
                    </span>
                  </div>

                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {position.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {position.tags.map((tag, index) => (
                      <span key={index} className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex-shrink-0">
                  <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 w-full lg:w-auto">
                    Apply now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load more button */}
        <div className="text-center mt-12">
          <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200">
            Load more positions
          </button>
        </div>
      </div>
    </section>
  );
}
