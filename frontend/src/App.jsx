import React from "react";
import { createBrowserRouter, ScrollRestoration, RouterProvider, Outlet } from "react-router-dom";
import Navbar from "./common/Navbar";
import Footer from "./common/Footer";
import Home from "./page/home/Home";
import ContactUs from "./page/contact/Contact";
import AboutPage from "./page/about/Aboutus";
import Gallery from "./page/gallery/Gallery";
import BlogPage from "./page/blog/Blog";
import BlogDetails from "./page/blog/Blogdetails";
import ProductPage from "./page/product/Product"; // Ye ab sirf category cards
import ProductDetail from "./page/product/Productdetails";
import CategoryPage from "./page/product/CategoryPage"; // Naya page

import EnquiryPopup from "./components/Enquiryform";

// Admin Imports
import { AuthProvider } from "./admin/context/AuthContext";
import Login from "./admin/pages/Login";
import AdminLayout from "./admin/components/AdminLayout";
import Dashboard from "./admin/pages/Dashboard";
import ProductList from "./admin/pages/products/ProductList";
import ProductForm from "./admin/pages/products/ProductForm";
import BlogList from "./admin/pages/blogs/BlogList";
import BlogEditor from "./admin/pages/blogs/BlogEditor";
import MediaLibrary from "./admin/pages/media/MediaLibrary";
import EnquiryInbox from "./admin/pages/enquiries/EnquiryInbox";
import HeroSlidesList from "./admin/pages/hero/HeroSlidesList";
import HeroSlidesForm from "./admin/pages/hero/HeroSlidesForm";
import TestimonialsList from "./admin/pages/testimonials/TestimonialsList";
import TestimonialsForm from "./admin/pages/testimonials/TestimonialsForm";
import GalleryManager from "./admin/pages/gallery/GalleryManager";
import FaqList from "./admin/pages/faqs/FaqList";
import FaqForm from "./admin/pages/faqs/FaqForm";
import ClientsList from "./admin/pages/clients/ClientsList";
import ClientsForm from "./admin/pages/clients/ClientsForm";
import PresenceList from "./admin/pages/presence/PresenceList";
import PresenceForm from "./admin/pages/presence/PresenceForm";
import AboutEditor from "./admin/pages/about/AboutEditor";
import SiteSettings from "./admin/pages/settings/SiteSettings";

const Layout = () => {
  return (
    <>
      <ScrollRestoration />
      <Navbar />
      <Outlet />
      <Footer />
      {/* Optional: Enquiry Popup globally */}
      <EnquiryPopup />
    </>
  );
};

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/contact",
        element: <ContactUs />,
      },
      {
        path: "/about",
        element: <AboutPage />,
      },
      {
        path: "/gallery",
        element: <Gallery />,
      },
      {
        path: "/blog",
        element: <BlogPage />,
      },
      {
        path: "/blog/:id",
        element: <BlogDetails />,
      },
      {
        path: "/product",
        element: <ProductPage />, // Ab sirf category cards
      },
      {
        path: "/product/:id",
        element: <ProductDetail />,
      },
      {
        path: "/category/:category",
        element: <CategoryPage />, // Naya dynamic route
      },
      
    ],
  },
  {
    path: "/admin/login",
    element: (
      <AuthProvider>
        <Login />
      </AuthProvider>
    ),
  },
  {
    path: "/admin",
    element: (
      <AuthProvider>
        <AdminLayout />
      </AuthProvider>
    ),
    children: [
      {
        path: "",
        element: <Dashboard />,
      },
      {
        path: "products",
        element: <ProductList />,
      },
      {
        path: "products/new",
        element: <ProductForm />,
      },
      {
        path: "products/edit/:id",
        element: <ProductForm />,
      },
      {
        path: "blogs",
        element: <BlogList />,
      },
      {
        path: "blogs/new",
        element: <BlogEditor />,
      },
      {
        path: "blogs/edit/:slug",
        element: <BlogEditor />,
      },
      {
        path: "media",
        element: <MediaLibrary />,
      },
      {
        path: "enquiries",
        element: <EnquiryInbox />,
      },
      {
        path: "hero",
        element: <HeroSlidesList />,
      },
      {
        path: "hero/new",
        element: <HeroSlidesForm />,
      },
      {
        path: "hero/edit/:id",
        element: <HeroSlidesForm />,
      },
      {
        path: "testimonials",
        element: <TestimonialsList />,
      },
      {
        path: "testimonials/new",
        element: <TestimonialsForm />,
      },
      {
        path: "testimonials/edit/:id",
        element: <TestimonialsForm />,
      },
      {
        path: "gallery",
        element: <GalleryManager />,
      },
      {
        path: "faqs",
        element: <FaqList />,
      },
      {
        path: "faqs/new",
        element: <FaqForm />,
      },
      {
        path: "faqs/edit/:id",
        element: <FaqForm />,
      },
      {
        path: "clients",
        element: <ClientsList />,
      },
      {
        path: "clients/new",
        element: <ClientsForm />,
      },
      {
        path: "clients/edit/:id",
        element: <ClientsForm />,
      },
      {
        path: "presence",
        element: <PresenceList />,
      },
      {
        path: "presence/new",
        element: <PresenceForm />,
      },
      {
        path: "presence/edit/:id",
        element: <PresenceForm />,
      },
      {
        path: "about",
        element: <AboutEditor />,
      },
      {
        path: "settings",
        element: <SiteSettings />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;