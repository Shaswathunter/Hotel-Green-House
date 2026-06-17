import {
FaPhone,
FaWhatsapp,
FaMapMarkerAlt,
FaArrowUp,
FaInstagram,
FaFacebookF,
} from "react-icons/fa";

const Footer = () => {
const scrollTop = () => {
window.scrollTo({
top: 0,
behavior: "smooth",
});
};

return ( <footer className="relative bg-[#050505] overflow-hidden border-t border-[#D4AF37]/10">
{/* Luxury Glow Effects */} <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#D4AF37]/5 blur-[220px] rounded-full pointer-events-none" />

```
  <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-[#D4AF37]/5 blur-[160px] rounded-full pointer-events-none" />

  <div className="container-xl py-24 relative z-10">
    {/* Top Grid */}
    <div className="grid lg:grid-cols-[1.4fr_1fr_1fr] gap-16 xl:gap-24 items-start">
      {/* Hotel Info */}
      <div>
        <h2
          className="text-4xl lg:text-5xl text-[#D4AF37] mb-5"
          style={{
            fontFamily: "Cinzel",
          }}
        >
          Hotel Green House
        </h2>

        <div className="w-24 h-[2px] bg-[#D4AF37] mb-7" />

        <p className="text-gray-400 leading-8 max-w-[420px]">
          Experience comfort and luxury just
          3 KM from the Taj Mahal. Designed
          for couples, families and
          international travellers seeking an
          unforgettable stay in Agra.
        </p>

        {/* Social Icons */}
        <div className="flex gap-4 mt-10">
          <a
            href="#"
            className="
              w-12
              h-12
              rounded-full
              border
              border-[#D4AF37]/20
              bg-white/[0.02]
              backdrop-blur-md
              flex
              items-center
              justify-center
              text-[#D4AF37]
              transition-all
              duration-300
              hover:bg-[#D4AF37]
              hover:text-black
              hover:-translate-y-1
              hover:shadow-[0_0_30px_rgba(212,175,55,0.35)]
            "
          >
            <FaInstagram />
          </a>

          <a
            href="#"
            className="
              w-12
              h-12
              rounded-full
              border
              border-[#D4AF37]/20
              bg-white/[0.02]
              backdrop-blur-md
              flex
              items-center
              justify-center
              text-[#D4AF37]
              transition-all
              duration-300
              hover:bg-[#D4AF37]
              hover:text-black
              hover:-translate-y-1
              hover:shadow-[0_0_30px_rgba(212,175,55,0.35)]
            "
          >
            <FaFacebookF />
          </a>

          <a
            href="https://wa.me/916397281698"
            target="_blank"
            rel="noreferrer"
            className="
              w-12
              h-12
              rounded-full
              border
              border-[#D4AF37]/20
              bg-white/[0.02]
              backdrop-blur-md
              flex
              items-center
              justify-center
              text-[#D4AF37]
              transition-all
              duration-300
              hover:bg-[#D4AF37]
              hover:text-black
              hover:-translate-y-1
              hover:shadow-[0_0_30px_rgba(212,175,55,0.35)]
            "
          >
            <FaWhatsapp />
          </a>
        </div>
      </div>

      {/* Contact */}
      <div>
        <h3
          className="text-3xl text-white mb-5"
          style={{
            fontFamily:
              "Playfair Display",
          }}
        >
          Contact Us
        </h3>

        <div className="w-20 h-[2px] bg-[#D4AF37]/70 mb-8" />

        <div className="space-y-8">
          <div className="flex gap-5">
            <FaPhone className="text-[#D4AF37] text-xl mt-1 shrink-0" />

            <div className="space-y-2">
              <p className="text-gray-300">
                +91 6397281698
              </p>

              <p className="text-gray-300">
                +91 8302440013
              </p>
            </div>
          </div>

          <div className="flex gap-5">
            <FaMapMarkerAlt className="text-[#D4AF37] text-xl mt-1 shrink-0" />

            <p className="text-gray-300 leading-8">
              Near East 45-46,
              Shilpgram Road,
              Taj Nagari Phase 1,
              Agra, Uttar Pradesh 282006
            </p>
          </div>
        </div>
      </div>

      {/* Book Card */}
      <div
        className="
          relative
          backdrop-blur-xl
          
          border-[#D4AF37]/15
          p-8
          overflow-hidden
          transition-all
          duration-500
          hover:border-[#D4AF37]/35
          hover:shadow-[0_0_50px_rgba(212,175,55,0.08)]
        "
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/5 to-transparent pointer-events-none" />

        <div className="relative z-10">
          <h3
            className="text-3xl text-white mb-5"
            style={{
              fontFamily:
                "Playfair Display",
            }}
          >
            Book Your Stay
          </h3>

          <div className="w-20 h-[2px] bg-[#D4AF37]/70 mb-7" />

          <p className="text-gray-400 leading-8 mb-8">
            Reserve your stay and experience
            premium hospitality, comfort and
            luxury at Hotel Green House,
            Agra.
          </p>

          <a
            href="https://wa.me/916397281698"
            target="_blank"
            rel="noreferrer"
            className="
              inline-flex
              items-center
              gap-3
              px-8
              py-4
              rounded-full
              text-black
              font-semibold
              transition-all
              duration-300
              hover:scale-105
              hover:shadow-[0_0_35px_rgba(212,175,55,0.35)]
            "
          >
            <FaWhatsapp />
            Book Now
          </a>
        </div>
      </div>
    </div>

    {/* Bottom */}
    <div
      className="
        mt-20
        pt-8
        border-t
        border-[#D4AF37]/10
        flex
        flex-col
        items-center
        gap-6
      "
    >
      <p className="text-gray-500 text-center">
        © {new Date().getFullYear()} Hotel
        Green House. All Rights Reserved.
      </p>

      <button
        onClick={scrollTop}
        className="
          w-14
          h-14
          rounded-full
          bg-[#D4AF37]
          text-black
          flex
          items-center
          justify-center
          transition-all
          duration-300
          hover:scale-110
          hover:shadow-[0_0_35px_rgba(212,175,55,0.4)]
        "
      >
        <FaArrowUp />
      </button>
    </div>
  </div>
</footer>
);
};

export default Footer;
