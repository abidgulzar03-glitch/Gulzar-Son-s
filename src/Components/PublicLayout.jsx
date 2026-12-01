import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import AOS from "aos";
import Navbar from "./Navbar";
import InfoBar from "./InfoBar";
import Footer from "./Footer";
import FloatingActions from "./FloatingActions";

export default function PublicLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });

    const frame = requestAnimationFrame(() => {
      AOS.refreshHard();
    });

    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return (
    <>
      <Navbar />

      <main className="page">
        <Outlet />
      </main>

      <InfoBar />

      <Footer />

      <FloatingActions />
    </>
  );
}
