import { useState, useEffect, useRef } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { Link } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import api from "../utils/api";

// Product Data with MANUAL PATHS
const engineGearbox = [
  { name: "Front cover petrol-3804", path: "/product/Front-cover-petrol-3804" },
  { name: "Anchor Bracket coral", path: "/product/Anchor-Bracket-coral" },
  { name: "Rear cover 5S-192", path: "/product/Rear-cover-5S-192" },
  { name: "Top cover-4S", path: "/product/Top-cover-4S" },
  { name: "Top cover housing-coral", path: "/product/Top-cover-housing-coral" },
  { name: "Front cover-4S", path: "/product/Front-cover-4S" },
  { name: "Lock plate", path: "/product/Lock-plate" },
  { name: "Front cover-5S-3806", path: "/product/Front-cover-5S-3806" },
  { name: "Front cover 1T-3802", path: "/product/Front-cover-1T-3802" },
  { name: "Top cover 5S-175", path: "/product/Top-cover-5S-175" },
  { name: "Rear half 5s-3834", path: "/product/Rear-half-5s-3834" },
  { name: "Rear half 5s-3829", path: "/product/Rear-half-5s-3829" },
  { name: "Rear cover 4s-188", path: "/product/Rear-cover-4s-188" },
  { name: "C Mount-coral", path: "/product/C-Mount-coral" },
  { name: "Shifter fork-coral 3806", path: "/product/Shifter-fork-coral-3806" },
  { name: "Bracket-coral", path: "/product/Bracket-coral" },
  { name: "Crank case", path: "/product/Crank-case" },
  { name: "Water pump body", path: "/product/Water-pump-body" },
  { name: "Thermostat cover-112", path: "/product/Thermostat-cover-112" },
  { name: "Thermostat cover-107", path: "/product/Thermostat-cover-107" },
  { name: "Bracket alternator-3808", path: "/product/Bracket-alternator-3808" },
  { name: "Rear cover 5s-196", path: "/product/Rear-cover-5s-196" },
  { name: "Cover Plate P-T-O(Aluminium)", path: "/product/Cover-Plate-P-T-O(Aluminium)" },
  { name: "Cover Plates Cambox Housing", path: "/product/Cover-Plates-Cambox-Housing" },
  { name: "Cover Assy, top sub(1ton)", path: "/product/Cover-Assy-top-sub(1ton)" },
  { name: "Cover Assy with bush Rear", path: "/product/Cover-Assy-With-Bush-Rear" },
  { name: "Adapter plate,oil sump", path: "/product/Adapter-plate-oil-sump" },
  { name: "Water box Assy", path: "/product/Water-box-Assy" },
  { name: "Gare case cover front", path: "/product/Gare-case-cover-front" },
  { name: "Adapter plate", path: "/product/Adapter-plate" },
  { name: "Bracket,Alternator Mtg", path: "/product/Bracket-Alternator-Mtg" },
  { name: "Top cover cng", path: "/product/Top-cover-cng" },
  { name: "Front cover Tcic", path: "/product/Front-cover-Tcic" },
  { name: "Cover Assy with bush rear(Bs4)", path: "/product/Cover-Assy-with-bush-rear-(Bs4)" },
  { name: "Rear cover LH speedo", path: "/product/Rear-cover-LH-speedo" },
  { name: "Cover, Front", path: "/product/Cover-Front" },
];

const engineWheel = [
  { name: "Hub Comp.Scooter", path: "/product/Hub-Comp-Scooter" },
  { name: "Hub Comp.Motorcycle", path: "/product/Hub-Comp-Motorcycle" },
  { name: "Cover L.Side", path: "/product/Cover-L-Side" },
  { name: "Crank Case R", path: "/product/Crank-Case-R" },
];

const brakeDrum = [
  { name: "RBD HERO HONDA", path: "/product/RBD-HERO-HONDA" },
  { name: "ACTIVA 6G", path: "/product/ACTIVA-6G" },
  { name: "RBD ACTIVA NEW MODEL", path: "/product/RBD-ACTIVA-NEW-MODEL" },
  { name: "FBD HERO HONDA", path: "/product/FBD-HERO-HONDA" },
  { name: "SCOOTY PEP", path: "/product/SCOOTY-PEP" },
  { name: "RBD YAMAHA", path: "/product/RBD-YAMAHA" },
  { name: "FBD YAMAHA", path: "/product/FBD-YAMAHA" },
  { name: "FBD SUPER SPLENDER", path: "/product/FBD-SUPER-SPLENDER" },
  { name: "CLUTCH COVER 70CC", path: "/product/CLUTCH-COVER-70CC" },
  { name: "RR SUZUKI", path: "/product/RR-SUZUKI" },
  { name: "FBD RR XL", path: "/product/FBD-RR-XL" },
  { name: "FBD KINETICK HONDA", path: "/product/FBD-KINETICK-HONDA" },
  { name: "RBD KB4S", path: "/product/RBD-KB4S" },
  { name: "FBD ACTIVA", path: "/product/FBD-ACTIVA" },
  { name: "FBD KB4S", path: "/product/FBD-KB4S" },
  { name: "RBD HONDA SHINE", path: "/product/RBD-HONDA-SHINE" },
  { name: "RBD TVS VICTOR", path: "/product/RBD-TVS-VICTOR" },
  { name: "RBD LML-XE", path: "/product/RBD-LML-XE" },
  { name: "RBD SUPER SPLENDER", path: "/product/RBD-SUPER-SPLENDER" },
  { name: "RBD TVS CHETAK", path: "/product/RBD-TVS-CHETAK" },
  { name: "CLUTCH COVER 100CC", path: "/product/CLUTCH-COVER-100CC" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);

  const handleSubmitQuote = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const formData = new FormData(e.target);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      mobile: formData.get("phone"),
      message: formData.get("message"),
      productName: "Quote Request",
    };

    try {
      await api.post("/enquiries", payload);
      alert("✅ Quote request submitted successfully!");
      setShowForm(false);
      if (formRef.current) formRef.current.reset();
    } catch (error) {
      alert("❌ Failed to submit quote request. Please try again.");
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  // 🔥 SEARCH STATES
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const allProducts = [...engineGearbox, ...engineWheel, ...brakeDrum];

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.trim() === "") {
      setSuggestions([]);
      return;
    }

    const filtered = allProducts.filter((item) =>
      item.name.toLowerCase().includes(value.toLowerCase())
    );

    setSuggestions(filtered);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && suggestions.length > 0) {
      window.location.href = suggestions[0].path;
    }
  };

  // Form reference
  const formRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navBg = scrolled
    ? "bg-black/60 backdrop-blur-md border-b border-white/5 shadow-lg"
    : "bg-black/10 backdrop-blur-[2px]";
  const navText = "text-white";
  const borderColor = "border-gray-100";

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Products", path: "/product", hasDropdown: true },
    { name: "Gallery", path: "/gallery" },
    { name: "Blogs", path: "/blog" },
    { name: "Contact", path: "/Contact" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 backdrop-blur-[2px] transition-all duration-300 ${navBg} ${navText}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center transition-transform duration-300 hover:scale-105"
          >
            <img
              className="h-10 sm:h-12 w-32 object-contain"
              src="/assets/image/logo/logo1.png"
              alt="Logo"
            />
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center space-x-6 font-semibold text-sm xl:text-base">
            {menuItems.map((item) => (
              <li
                key={item.name}
                className="relative group transition-colors duration-200 hover:text-[#BB0F02]"
                onMouseEnter={() =>
                  item.hasDropdown ? setDropdownOpen(true) : null
                }
                onMouseLeave={() =>
                  item.hasDropdown ? setDropdownOpen(false) : null
                }
              >
                <Link to={item.path} className="block py-2">
                  {item.name}
                </Link>
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#BB0F02] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left"></span>

                {/* Desktop Dropdown */}
                {item.hasDropdown && dropdownOpen && (
                  <div className="absolute -left-[445px] top-full w-screen bg-white text-black shadow-xl p-8 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-16 z-50">
                    {/* ENGINE & GEARBOX */}
                    <div className="col-span-3">
                      <h4 className="font-bold text-[#BB0F02] mb-3 border-b pb-1 border-red-500">
                        ENGINE & GEARBOX
                      </h4>
                      <div className="grid grid-cols-2 gap-x-6 text-sm">
                        {engineGearbox.map((prod) => (
                          <Link
                            key={prod.name}
                            to={prod.path}
                            onClick={() => setDropdownOpen(false)}
                            className="block hover:text-[#BB0F02] transition-colors"
                          >
                            {prod.name}
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* ENGINE & WHEEL */}
                    <div>
                      <h4 className="font-bold text-[#BB0F02] mb-3 border-b pb-1 border-red-500">
                        ENGINE & WHEEL
                      </h4>
                      <ul className="space-y-1 text-sm">
                        {engineWheel.map((prod) => (
                          <Link
                            key={prod.name}
                            to={prod.path}
                            onClick={() => setDropdownOpen(false)}
                            className="block hover:text-[#BB0F02] transition-colors"
                          >
                            {prod.name}
                          </Link>
                        ))}
                      </ul>
                    </div>

                    {/* BRAKE DRUM */}
                    <div className="col-span-2">
                      <h4 className="font-bold text-[#BB0F02] mb-3 border-b pb-1 border-red-500">
                        BRAKE DRUM
                      </h4>
                      <ul className="grid grid-cols-1 gap-x-4 text-sm">
                        {brakeDrum.map((prod) => (
                          <Link
                            key={prod.name}
                            to={prod.path}
                            onClick={() => setDropdownOpen(false)}
                            className="block hover:text-[#BB0F02] transition-colors"
                          >
                            {prod.name}
                          </Link>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* Desktop Search + Button */}
          <div className="hidden lg:flex items-center space-x-3">

            {/* 🔥 SEARCH WITH SUGGESTIONS */}
            <div className="relative">
              <div
                className={`flex items-center border rounded-full px-3 py-2 w-44 xl:w-60 ${borderColor} transition-all duration-300 focus-within:ring-2 focus-within:ring-[#BB0F02]`}
              >
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onKeyDown={handleKeyDown}
                  placeholder="Search products..."
                  className="w-full bg-transparent outline-none text-sm text-white placeholder-gray-300"
                />
                <FiSearch className="text-gray-300 text-lg ml-2 flex-shrink-0 cursor-pointer hover:text-[#BB0F02] transition-colors duration-200" />
              </div>

              {suggestions.length > 0 && (
                <div className="absolute top-full left-0 w-full bg-white text-black rounded-md shadow-lg mt-1 max-h-60 overflow-y-auto z-[9999]">
                  {suggestions.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={() => {
                        setSearchQuery("");
                        setSuggestions([]);
                      }}
                      className="block px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => setShowForm(true)}
              className="bg-[#BB0F02] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#a10c00] transition-all shadow-md text-sm xl:text-base transform hover:scale-105 hover:shadow-lg"
            >
              Get a Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden z-[100] relative text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <HiX className="w-7 h-7" />
            ) : (
              <HiMenu className="w-7 h-7" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden fixed top-0 left-0 w-3/4 h-screen bg-black/95 text-gray-100 transform transition-transform duration-500 ease-in-out z-40 ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="p-6">

            {/* Logo in Mobile */}
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="block mb-8"
            >
              <img
                className="h-10 w-32 object-contain"
                src="/assets/image/logo/logo1.png"
                alt="Logo"
              />
            </Link>

            {/* Mobile Nav Links */}
            <ul className="space-y-4 text-lg font-medium">
              {menuItems.map((item) => (
                <li key={item.name}>
                  {item.hasDropdown ? (
                    <div>
                      <button
                        onClick={() =>
                          setMobileDropdownOpen(!mobileDropdownOpen)
                        }
                        className="flex items-center justify-between w-full text-left hover:text-[#BB0F02] transition-colors"
                      >
                        {item.name}
                        <span
                          className={`ml-2 transition-transform duration-200 ${
                            mobileDropdownOpen ? "rotate-180" : ""
                          }`}
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </span>
                      </button>

                      {/* Mobile Dropdown */}
                      {mobileDropdownOpen && (
                        <div className="mt-3 pl-4 space-y-4 text-sm border-l-2 border-[#BB0F02] max-h-96 overflow-y-auto">

                          {/* ENGINE & GEARBOX */}
                          <div>
                            <h4 className="font-bold text-[#BB0F02] mb-2">
                              ENGINE & GEARBOX
                            </h4>
                            <ul className="space-y-1">
                              {engineGearbox.map((prod) => (
                                <Link
                                  key={prod.name}
                                  to={prod.path}
                                  onClick={() => {
                                    setIsOpen(false);
                                    setMobileDropdownOpen(false);
                                  }}
                                  className="block hover:text-[#BB0F02] transition-colors"
                                >
                                  {prod.name}
                                </Link>
                              ))}
                            </ul>
                          </div>

                          {/* ENGINE & WHEEL */}
                          <div>
                            <h4 className="font-bold text-[#BB0F02] mb-2">
                              ENGINE & WHEEL
                            </h4>
                            <ul className="space-y-1">
                              {engineWheel.map((prod) => (
                                <Link
                                  key={prod.name}
                                  to={prod.path}
                                  onClick={() => {
                                    setIsOpen(false);
                                    setMobileDropdownOpen(false);
                                  }}
                                  className="block hover:text-[#BB0F02] transition-colors"
                                >
                                  {prod.name}
                                </Link>
                              ))}
                            </ul>
                          </div>

                          {/* BRAKE DRUM */}
                          <div>
                            <h4 className="font-bold text-[#BB0F02] mb-2">
                              BRAKE DRUM
                            </h4>
                            <ul className="space-y-1">
                              {brakeDrum.map((prod) => (
                                <Link
                                  key={prod.name}
                                  to={prod.path}
                                  onClick={() => {
                                    setIsOpen(false);
                                    setMobileDropdownOpen(false);
                                  }}
                                  className="block hover:text-[#BB0F02] transition-colors"
                                >
                                  {prod.name}
                                </Link>
                              ))}
                            </ul>
                          </div>

                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className="block hover:text-[#BB0F02] transition-colors"
                    >
                      {item.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            {/* Mobile Get a Quote Button */}
            <button
              onClick={() => {
                setShowForm(true);
                setIsOpen(false);
              }}
              className="mt-8 w-full bg-[#BB0F02] text-white py-2 rounded-lg font-medium hover:bg-[#a10c00] transition-all"
            >
              Get a Quote
            </button>
          </div>
        </div>
      </nav>

      {/* Quote Modal */}
      {showForm && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowForm(false)}
          ></div>

          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 sm:p-8 z-50 animate-fadeIn max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-3 right-4 text-gray-500 hover:text-[#BB0F02] text-2xl"
            >
              ×
            </button>

            <h2 className="text-2xl font-bold mb-6 text-center text-[#BB0F02]">
              Get a Quote
            </h2>

            <form
              ref={formRef}
              onSubmit={handleSubmitQuote}
              className="space-y-4"
            >
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#BB0F02]"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#BB0F02]"
                required
              />
              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#BB0F02]"
                required
              />
              <textarea
                rows="4"
                name="message"
                placeholder="Message"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-[#BB0F02]"
                required
              ></textarea>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#BB0F02] text-white py-2 rounded-lg font-semibold hover:bg-[#a10c00] transition-all disabled:opacity-50"
              >
                {submitting ? "Submitting..." : "Submit"}
              </button>
            </form>

          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
