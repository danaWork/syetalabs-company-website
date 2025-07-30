import Image from "next/image";

export default function CompanyValuesSection() {
  const values = [
    {
      id: 1,
      title: "Company values",
      description: "Our company culture is built on strong values that guide everything we do.",
      image: "/about_image_temp.jpg"
    },
    {
      id: 2,
      title: "Friendly atmosphere",
      description: "We foster a welcoming environment where everyone feels valued and heard.",
      image: "/about_image_temp.jpg"
    },
    {
      id: 3,
      title: "Work-life balance",
      description: "We believe in healthy work-life balance to help our team thrive both personally and professionally.",
      image: "/about_image_temp.jpg"
    },
    {
      id: 4,
      title: "Everyday grow",
      description: "Continuous learning and growth opportunities are at the heart of our culture.",
      image: "/about_image_temp.jpg"
    }
  ];

  return (
    <section className="bg-white py-16 px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            What makes <span className="text-green-600">Seyta Labs</span>
            <br />
            a great place to work?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value) => (
            <div key={value.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative h-48">
                <Image
                  src={value.image}
                  alt={value.title}
                  fill
                  className="object-cover"
                  quality={90}
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
