import React, { useRef, useEffect } from 'react';
import Herosection from "../home/Herosection";
import About from "../home/About";
import Product from "../home/Product";
import Whatwedo from "../home/Whatwedo";
import PresenceSection from "../home/PresenceSection";
import Testimonials from "../home/Testimonials";
import Blog from "../home/Blog";
import ClientSection from './Ourclient';
import EnquiryPopup from '../../components/Enquiryform';
import FaqSection from './Faq';
import ComponentManufacturers from '../home/ComponentManufacturers';
import CoInnovation from './Journey';

const Home = () => {
  const popupRef = useRef();

  // Optional: Prevent popup from showing again if user closed it
  useEffect(() => {
    const hasClosedPopup = sessionStorage.getItem('enquiryPopupClosed');

    if (!hasClosedPopup) {
      const timer = setTimeout(() => {
        popupRef.current?.openPopup();
      }, 5000); // 8 seconds

      return () => clearTimeout(timer);
    }
  }, []);

  // Track when popup is closed
  const handlePopupClose = () => {
    sessionStorage.setItem('enquiryPopupClosed', 'true');
  };

  return (
    <div>
      {/* Enquiry Popup - Auto open after 8s (only once per session) */}
      <EnquiryPopup ref={popupRef} onClose={handlePopupClose} />

      {/* All Sections */}
      <Herosection />
      <About />
      <Product />
      <Whatwedo />
      <PresenceSection />
      <CoInnovation />
      <ComponentManufacturers />
      <Blog />
      <FaqSection />
      <Testimonials />
      <ClientSection />
    </div>
  );
};

export default Home;