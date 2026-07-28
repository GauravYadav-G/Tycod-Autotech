import React, { useState, useEffect } from "react";
import api from "../../utils/api";

const ContactUs = () => {
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const { data } = await api.get("/settings");
        setSettings(data);
      } catch (error) {
        console.error("Error loading settings in ContactUs", error);
      }
    };
    fetchSettings();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      mobile: formData.get("mobile"),
      message: formData.get("message"),
    };

    try {
      await api.post("/enquiries", payload);
      alert("✅ Message submitted successfully!");
      e.target.reset();
    } catch (error) {
      alert("❌ Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* ---------------- BANNER SECTION ---------------- */}
      <div className="relative w-full h-[290px] sm:h-[300px] md:h-[380px] overflow-hidden">
        <img
          src="/assets/image/Banner/contact.avif"
          alt="Contact Us Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white text-center tracking-wide">
            Contact Us
          </h1>
        </div>
      </div>

      {/* ---------------- CONTACT FORM SECTION ---------------- */}
      <div className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Contact Form */}
              <div className="py-8 px-5 sm:px-8 md:px-10 lg:col-span-1 xl:p-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Send us a message
                </h3>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_template" value="table" />

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      className="py-3 px-4 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Your full name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      className="py-3 px-4 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Phone No
                    </label>
                    <input
                      type="text"
                      name="mobile"
                      className="py-3 px-4 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Enter your number"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Message
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      className="py-3 px-4 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Tell us how we can help you..."
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white transition duration-150 ease-in-out ${
                      loading
                        ? "bg-[#1F1F1F] cursor-not-allowed"
                        : "bg-[#1F1F1F] hover:bg-black"
                    }`}
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </form>
              </div>

              {/* Contact Info Section */}
              <div className="bg-[#1F1F1F] py-10 px-5 sm:px-8 md:px-10 lg:col-span-1 xl:p-12">
                <h3 className="text-2xl font-bold text-white mb-6">
                  Contact Information
                </h3>
                <p className="mt-4 text-base sm:text-lg text-white max-w-3xl">
                  Fill out the form and our team will get back to you within 24
                  hours.
                </p>

                <dl className="mt-8 space-y-6">
                  <div className="flex items-start">
                    <dt>
                      <svg
                        className="h-6 w-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </dt>
                    <dd className="ml-3 text-white">
                      <p>{settings?.address || "Plot No-34, Sector -11, Sidcul, Rudrapur, Udham Singh Nagar"}</p>
                    </dd>
                  </div>

                  <div className="flex items-start">
                    <dt>
                      <svg
                        className="h-6 w-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257 4.493 1.498V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </dt>
                    <dd className="ml-3 text-white">
                      <a href={`tel:${settings?.phone || "+919990698236"}`} className="hover:text-white">
                        {settings?.phone || "+91 99906 98236"}
                      </a>
                    </dd>
                  </div>

                  <div className="flex items-start">
                    <dt>
                      <svg
                        className="h-6 w-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7H3v10a2 2 0 002 2z"
                        />
                      </svg>
                    </dt>
                    <dd className="ml-3 text-white">
                      <a
                        href={`mailto:${settings?.email || "daksh@tycod.in"}`}
                        className="hover:text-white"
                      >
                        {settings?.email || "daksh@tycod.in"}
                      </a>
                    </dd>
                  </div>
                </dl>

                {/* Google Map */}
                <div className="mt-10 rounded-lg overflow-hidden shadow-lg">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3489.4209186894536!2d79.41861304741768!3d29.00452611239178!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a081004820775d%3A0x857c244ce80844ec!2sTycod%20Autotech%20Pvt%20Ltd!5e0!3m2!1sen!2sin!4v1762250243750!5m2!1sen!2sin"
                    width="100%"
                    height="250"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    title="Tycod Map"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
