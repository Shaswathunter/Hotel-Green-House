import { FaPhone, FaWhatsapp } from "react-icons/fa";

const MobileCTA = () => {
  return (
    <div className="fixed bottom-0 left-0 z-50 grid w-full grid-cols-2 md:hidden">
      <a
        href="tel:6397281698"
        className="flex items-center justify-center gap-2 bg-black py-4 text-[#D4AF37]"
      >
        <FaPhone />
        Call Now
      </a>

      <a
        href="https://wa.me/916397281698"
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-2 bg-[#D4AF37] py-4 font-semibold text-black"
      >
        <FaWhatsapp />
        WhatsApp
      </a>
    </div>
  );
};

export default MobileCTA;