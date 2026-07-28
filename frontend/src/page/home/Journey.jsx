import React from "react";

const CoInnovation = () => {
  return (
    <section className="bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div>
          <p className="text-[#B70801] text-sm font-medium mb-3">
            Advanced Engineering & Manufacturing
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Co-innovation powering<br />precision auto components
          </h2>
          <p className="text-gray-700 text-base leading-relaxed mb-8">
            At our core lies a commitment to innovation and collaboration. We
            partner with OEMs and industry experts to develop high-performance
            automotive parts that meet global standards of quality, durability,
            and efficiency. From concept to production, every component is
            crafted with precision engineering and advanced manufacturing
            technology — driving excellence on every road.
          </p>
        </div>

        {/* Right Image */}
        <div className="flex justify-center lg:justify-end">
          <img
            src="https://i.pinimg.com/1200x/0f/2b/1b/0f2b1b40ff2a271da9c1778bd8455da0.jpg"
            alt="Co-innovation in auto parts"
            className="rounded-xl h-[400px] shadow-md w-full max-w-md lg:max-w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default CoInnovation;
