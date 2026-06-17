import {
  FaPhone,
  FaWhatsapp,
  FaMapMarkerAlt,
} from "react-icons/fa";

const ContactCTA = () => {
  return (
<section
  className="
    reveal
    pt-32
    lg:pt-40
    pb-24
    lg:pb-32
    bg-[#111111]
    overflow-hidden
    relative
  "
>      {/* Glow */}
      <div
        className="
          absolute
          top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-[600px]
          h-[600px]
          bg-yellow-500/5
          blur-[150px]
          rounded-full
          pointer-events-none
        "
      />

      <div
        className="
          relative
          z-10
          w-full
          flex
          justify-center
          px-5
          md:px-8
        "
      >
        <div
          className="
            w-full
            max-w-[900px]
            flex
            flex-col
            items-center
            text-center
          "
        >
          {/* Heading */}
          <p className="text-[#D4AF37] uppercase tracking-[6px] text-sm mb-4">
            Book Your Stay
          </p>

          <h2
            className="
              text-4xl
              sm:text-5xl
              lg:text-6xl
              text-white
              leading-[1.1]
              mb-8
              w-full
              text-center
            "
            style={{
              fontFamily: "Cinzel",
            }}
          >
            Experience Luxury At
            <br />
            Hotel Green House
          </h2>

          <div className="w-24 h-[2px] bg-[#D4AF37] mb-12" />

          {/* Address */}
          <div className="flex flex-col items-center mb-14 w-full">
            <div
              className="
                w-20
                h-20
                rounded-full
                bg-[#D4AF37]
                text-black
                flex
                items-center
                justify-center
                text-3xl
                mb-6
              "
            >
              <FaMapMarkerAlt />
            </div>

            <h3
              className="
                text-2xl
                text-white
                mb-4
              "
              style={{
                fontFamily:
                  "Playfair Display",
              }}
            >
              Hotel Green House
            </h3>

            <p
              className="
                text-gray-400
                leading-8
                text-center
                max-w-[600px]
              "
            >
              Near East 45-46,
              Shilpgram Road,
              Taj Nagari Phase 1,
              Agra, Uttar Pradesh
              282006
            </p>
          </div>

          {/* Buttons */}
          <div
            className="
              flex
              flex-col
              sm:flex-row
              justify-center
              items-center
              gap-5
              w-full
              mb-12
            "
          >
            <a
              href="tel:6397281698"
              className="
                w-full
                max-w-[240px]
                h-14
                rounded-full
                bg-[#D4AF37]
                text-black
                font-semibold
                flex
                items-center
                justify-center
                gap-3
                transition-all
                duration-300
                hover:scale-105
              "
            >
              <FaPhone />
              Call Now
            </a>

            <a
              href="https://wa.me/916397281698"
              target="_blank"
              rel="noreferrer"
              className="
                w-full
                max-w-[240px]
                h-14
                rounded-full
                bg-white/10
                text-white
                font-semibold
                flex
                items-center
                justify-center
                gap-3
                transition-all
                duration-300
                hover:bg-[#D4AF37]
                hover:text-black
              "
            >
              <FaWhatsapp />
              WhatsApp
            </a>
          </div>

          {/* Numbers */}
          <p className="text-gray-400 mb-3 text-center">
            Contact this property for rates and
            availability
          </p>

          <p className="text-[#D4AF37] text-lg md:text-xl font-medium text-center">
            +91 6397281698
            <span className="mx-3 text-gray-500">
              |
            </span>
            +91 8302440013
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;