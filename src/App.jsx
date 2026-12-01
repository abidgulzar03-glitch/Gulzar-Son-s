import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AOS from "aos";

import PublicLayout from "./Components/PublicLayout";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Services from "./Pages/Services";
import Portfolio from "./Pages/Portfolio";
import Gallery from "./Pages/Gallery";
import Contact from "./Pages/Contact";

const Login = lazy(() => import("./Admin/Login"));
const AdminLayout = lazy(() => import("./Admin/AdminLayout"));
const Dashboard = lazy(() => import("./Admin/Dashboard"));
const Messages = lazy(() => import("./Admin/Messages"));
const GalleryAdmin = lazy(() => import("./Admin/GalleryAdmin"));
const ServicesAdmin = lazy(() => import("./Admin/ServicesAdmin"));
const InstagramAdmin = lazy(() => import("./Admin/InstagramAdmin"));

function App() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      offset: 40,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/admin/login" element={<Login />} />

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="messages" element={<Messages />} />
            <Route path="gallery" element={<GalleryAdmin />} />
            <Route path="services" element={<ServicesAdmin />} />
            <Route path="instagram" element={<InstagramAdmin />} />
          </Route>

          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
