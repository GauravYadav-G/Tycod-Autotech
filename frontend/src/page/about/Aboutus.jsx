import React, { useEffect, useState } from "react";
import api from "../../utils/api";

export default function AboutPage() {
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        const { data } = await api.get("/about");
        setAboutData(data);
      } catch (error) {
        console.error("Failed to load About Us page content", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAboutData();
  }, []);

  if (loading || !aboutData) {
    return (
      <div className="flex items-center justify-center min-h-[50vh] bg-white">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#B00500]"></div>
      </div>
    );
  }

  // Parse HTML lists split by <br> or newlines into clean array items
  const parseList = (htmlStr) => {
    if (!htmlStr) return [];
    return htmlStr
      .split(/<br\s*\/?>|\n/i)
      .map((item) => item.replace(/<\/?[^>]+(>|$)/g, "").trim()) // strip any leftover tags
      .filter((item) => item.length > 0 && item !== "•");
  };

  const valuesList = parseList(aboutData.valuesText);
  const featuresList = parseList(aboutData.featuresText);

  return (
    <div className="w-full bg-white">
      {/* ---------------- ABOUT US SECTION ---------------- */}
      <section className="w-full">
        {/* Desktop Banner */}
        <div className="relative hidden md:block">
          <img
            src={aboutData.bannerDesktop || "/assets/image/Banner/aboutus.jpg"}
            alt="Banner"
            className="w-full object-cover"
          />
        </div>

        {/* Mobile Banner */}
        <div className="relative block md:hidden">
          <img
            src={aboutData.bannerMobile || "/assets/image/Banner/mobile-view-aboutus.jpg"}
            alt="Mobile Banner"
            className="w-full h-auto object-cover"
          />
        </div>

        {/* About Us Content */}
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center md:items-start gap-8">
          {/* Left Side: Image */}
          <div className="w-full md:w-1/2">
            <img
              src={aboutData.whoWeAreImage || "/assets/image/about/Two-Wheeler-Parts.jpg"}
              alt="About Us"
              className="w-full h-auto md:h-[400px] object-cover rounded-lg shadow-lg"
            />
          </div>

          {/* Right Side: Content */}
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl font-bold mb-4 text-center md:text-left text-gray-800">
              {aboutData.whoWeAreTitle}
            </h2>
            <div 
              className="text-gray-700 text-sm md:text-base text-justify md:text-left leading-relaxed space-y-3"
              dangerouslySetInnerHTML={{ __html: aboutData.whoWeAreText }}
            />
          </div>
        </div>
      </section>

      {/* ---------------- VISION MISSION & VALUES ---------------- */}
      <div className="text-center bg-white mb-4 px-4 py-6">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-800">
          VISION MISSION & <span className="text-[#B00500]">VALUES</span>
        </h1>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
        {/* Our Vision */}
        <div className="bg-[#B00500] text-white p-6 sm:p-8 flex flex-col justify-center text-center md:text-left min-h-[220px]">
          <h2 className="text-2xl font-bold mb-4">OUR VISION</h2>
          <div 
            className="text-base leading-relaxed"
            dangerouslySetInnerHTML={{ __html: aboutData.visionText }}
          />
        </div>

        {/* Center Image */}
        <div className="bg-gray-300 relative overflow-hidden h-[200px] md:h-auto">
          <img
            src={aboutData.visionImage || "/assets/image/about/OUR-VISION-image.jpeg"}
            alt="Our Vision"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Our Mission */}
        <div className="bg-[#B00500] text-white p-6 sm:p-8 flex flex-col justify-center text-center md:text-left min-h-[220px]">
          <h2 className="text-2xl font-bold mb-4">OUR MISSION</h2>
          <div 
            className="text-base leading-relaxed"
            dangerouslySetInnerHTML={{ __html: aboutData.missionText }}
          />
        </div>
      </div>

      {/* Our Values Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
        {/* Left Image */}
        <div className="bg-gray-300 relative overflow-hidden h-[200px] md:h-auto">
          <img
            src={aboutData.missionImage || "/assets/image/about/OUR-MISSION-image.jpeg"}
            alt="Our Mission"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Values Content */}
        <div className="bg-[#B00500] text-white p-6 sm:p-8 flex flex-col justify-center text-center md:text-left min-h-[220px]">
          <h2 className="text-2xl font-bold mb-6">OUR VALUES</h2>
          <ul className="space-y-3 text-base">
            {valuesList.map((val, idx) => (
              <li key={idx}>• {val}</li>
            ))}
            {valuesList.length === 0 && (
              <>
                <li>• Customer Centric</li>
                <li>• Respect for individuals & Trust in Relationship</li>
                <li>• Accountability to Stakeholders</li>
              </>
            )}
          </ul>
        </div>

        {/* Right Image */}
        <div className="bg-gray-300 relative overflow-hidden h-[200px] md:h-auto">
          <img
            src={aboutData.valuesImage || "/assets/image/about/OUR-VALUES-image.jpeg"}
            alt="Our Values"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* ---------------- FEATURES SECTION ---------------- */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center py-10 md:py-16">
        <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 px-6">
          {/* Left Content Section */}
          <div className="flex flex-col justify-center space-y-6 text-white">
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              {aboutData.featuresHeading}
            </h1>

            <ul className="space-y-3 text-base">
              {featuresList.map((feat, idx) => (
                <li key={idx}>• {feat}</li>
              ))}
              {featuresList.length === 0 && (
                <>
                  <li>• ISO 50001:2011 Certified Manufacturing Facility</li>
                  <li>• High-Quality Materials for Durable Auto Components</li>
                  <li>• On-Time Delivery for All Automotive Orders</li>
                </>
              )}
            </ul>
          </div>

          {/* Right Image Section */}
          <div className="flex justify-center items-center">
            <img
              src={aboutData.featuresImage || "/assets/image/about/composition-new-bolts-nuts.avif"}
              className="object-cover w-full h-[250px] md:h-[550px] rounded-2xl shadow-2xl"
              alt="Auto Components"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
