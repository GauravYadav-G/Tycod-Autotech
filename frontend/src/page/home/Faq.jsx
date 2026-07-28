import { section } from "framer-motion/client";
import React, { useState, useEffect } from "react";
import api from "../../utils/api";

const FaqSection = () => {
  const [faqs, setFaqs] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const { data } = await api.get("/faqs");
        setFaqs(data);
      } catch (error) {
        console.error("Error fetching FAQs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFaqs();
  }, []);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  if (loading || faqs.length === 0) {
    return null; // hide if loading or empty
  }

  return (
    <section>
      <h2 className="text-3xl md:text-3xl text-center font-bold text-gray-800 mb-3">
        Frequently Asked Questions
      </h2>
      <div className="w-24 h-0.5 bg-[#B20600] mx-auto mb-6"></div>

      <div className="w-full bg-white py-6  px-6 lg:px-20 flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* ---------- LEFT CONTENT ---------- */}

        <div className="w-full lg:w-1/2">
          {/* FAQ ACCORDION */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border-b border-gray-200 pb-3 shadow-md rounded-md px-2 cursor-pointer"
                onClick={() => toggleFAQ(index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-md font-semibold text-gray-700">
                    {faq.question}
                  </h3>
                  <span className="text-gray-500 text-2xl">
                    {activeIndex === index ? "−" : "+"}
                  </span>
                </div>
                {activeIndex === index && (
                  <p
                    className="mt-2 text-gray-500 text-sm leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: faq.answer }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ---------- RIGHT IMAGE ---------- */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <video
            src="/assets/video/Faq.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-[95%] h-[280px]  rounded-xl shadow-lg object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
