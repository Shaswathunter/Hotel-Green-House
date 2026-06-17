import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import MobileCTA from "../components/MobileCTA/MobileCTA";
import CustomCursor from "../components/CustomCursor/CustomCursor";
import FloatingWhatsApp from "../components/FloatingWhatsapp/FloatingWhatsapp";
import useLenis from "../hooks/useLenis";

const MainLayout = () => {
  useLenis();

  return (
    <>
      <CustomCursor />

      <Navbar />

      <main
        style={{
          minHeight: "100vh",
          paddingTop: "80px", // Navbar height
          paddingBottom: "80px",
        }}
      >
        <Outlet />
      </main>

      <Footer />

      <MobileCTA />
      <FloatingWhatsApp />
    </>
  );
};

export default MainLayout;