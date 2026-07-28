import React from "react";
import "../../WhatWeDo.css"; // Custom CSS file

const WhatWeDo = () => {
  const cards = [
  {
    id: 1,
    title: "Precision Auto Components Manufacturing",
    desc: "We specialize in designing and manufacturing high-quality precision automotive components that meet global standards. Our range includes gears, shafts, bushings, and other critical parts engineered with meticulous accuracy to ensure long-lasting performance and reliability in every vehicle system.",
    image:
      "/assets/image/whatwe/Precision-Auto-Components-Manufacturing.jpg",
  },
  {
    id: 2,
    title: "OEM & Aftermarket Supply",
    desc: "We proudly serve both Original Equipment Manufacturers (OEMs) and the aftermarket sector by providing durable, performance-tested components. Our deep understanding of diverse client needs allows us to deliver tailor-made solutions, ensuring seamless compatibility, competitive pricing, and dependable supply chains.",
    image:
      "/assets/image/whatwe/OEM&Aftermarket-Supply.webp",
  },
  {
    id: 3,
    title: "Advanced Machining & Technology",
    desc: "Our production facilities are equipped with state-of-the-art CNC machining, die-casting, and precision grinding technologies. By integrating automation and digital quality control, we achieve exceptional consistency, reduced lead times, and unmatched accuracy in every product that leaves our factory floor.",
    image: "/assets/image/whatwe/Advanced-Machining&Technology.jpg",
  },
  {
    id: 4,
    title: "Sustainability & Efficiency",
    desc: "We focus on eco-friendly processes and energy-efficient production methods, ensuring every stage of manufacturing minimizes environmental impact. Through waste reduction, optimized resource use, and sustainable materials, we contribute to a cleaner and more responsible future for the automotive industry.",
    image:
      "/assets/image/whatwe/Sustainability&Efficiency.jpg",
  },
];

  return (
    <section
      className="bg-[#EEECEA] bg-cover py-6"
      style={{
        backgroundImage:
          "url('/assets/image/whatwe/theme.jpg')",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-[#B91C1C] mb-8">What we do</h2>

        {/* Cards Container */}
        <div className="what-we-do-container">
          {cards.map((card) => (
            <div key={card.id} className="what-we-do-card">
              {/* Image Side */}
              <div className="img-container">
                <img src={card.image} alt={card.title} />
              </div>

              {/* Text Side */}
              <div className="card-details">
                <h3 className="text-2xl font-bold text-[#B91C1C] mb-4">
                  {card.title}
                </h3>
                <p className="text-gray-700 leading-relaxed mb-0">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
