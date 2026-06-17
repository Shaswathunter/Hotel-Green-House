import { FaWhatsapp } from "react-icons/fa";

const FloatingWhatsApp = () => {
  return (
    <a
      href="https://wa.me/916397281698"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="
        fixed
        bottom-24
        md:bottom-8
        right-5
        z-[999]
        w-16
        h-16
        rounded-full
        bg-[#25D366]
        text-white
        flex
        items-center
        justify-center
        text-3xl
        shadow-2xl
        hover:scale-110
        transition-all
        duration-300
        animate-pulse
      "
    >
      <FaWhatsapp />
    </a>
  );
};

export default FloatingWhatsApp;