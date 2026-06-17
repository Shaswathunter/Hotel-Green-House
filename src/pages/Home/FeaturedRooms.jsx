import {
  FaWhatsapp,
  FaArrowRight,
} from "react-icons/fa";

const rooms = [
  {
    title: "Non-AC Room",
    description:
      "Comfortable and spacious rooms designed for couples and families visiting Agra.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945",
  },
  {
    title: "Premium Room",
    description:
      "Elegant interiors with luxury amenities for a memorable stay experience.",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
  },
];

const FeaturedRooms = () => {
  return (
    <section className="reveal py-20 lg:py-28 bg-[#0A0A0A] overflow-hidden">
      <div className="container-xl">
        {/* Heading */}
        <div
          className="
            flex
            flex-col
            items-center
            text-center
            mb-16
            lg:mb-20
          "
        >
          <p className="text-[#D4AF37] uppercase tracking-[6px] text-sm mb-4">
            Luxury Rooms
          </p>

          <h2
            className="
              text-4xl
              sm:text-5xl
              lg:text-6xl
              text-white
              leading-[1.1]
              mb-6
              max-w-[800px]
            "
            style={{
              fontFamily: "Cinzel",
            }}
          >
            Stay In Comfort & Elegance
          </h2>

          <div className="w-24 h-[2px] bg-[#D4AF37]" />
        </div>

        {/* Cards */}
        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-8
            xl:gap-12
            max-w-[1500px]
            mx-auto
          "
        >
          {rooms.map((room, index) => (
            <div
              key={index}
              className="
                group
                bg-[#181818]
                rounded-[32px]
                overflow-hidden
                border
                border-yellow-600/20
                flex
                flex-col
                transition-all
                duration-500
                hover:border-[#D4AF37]
                hover:shadow-[0_0_40px_rgba(212,175,55,0.12)]
              "
            >
              {/* Image */}
              <div
                className="
                  h-[260px]
                  md:h-[320px]
                  overflow-hidden
                "
              >
                <img
                  src={room.image}
                  alt={room.title}
                  loading="lazy"
                  className="
                    stagger-card
                    w-full
                    h-full
                    object-cover
                    transition-all
                    duration-700
                    group-hover:scale-110
                  "
                />
              </div>

              {/* Content */}
              <div
                className="
                  flex
                  flex-col
                  flex-1
                  p-6
                  md:p-8
                "
              >
                <h3
                  className="
                    text-3xl
                    text-[#D4AF37]
                    mb-5
                    text-center
                  "
                  style={{
                    fontFamily:
                      "Playfair Display",
                  }}
                >
                  {room.title}
                </h3>

                <p
                  className="
                    text-gray-400
                    leading-8
                    text-center
                    mb-8
                    flex-1
                  "
                >
                  {room.description}
                </p>

                {/* Buttons */}
                <div
                  className="
                    flex
                    flex-col
                    sm:flex-row
                    gap-4
                    justify-center
                  "
                >
                  <a
                    href="https://wa.me/916397281698"
                    target="_blank"
                    rel="noreferrer"
                    className="
                      flex
                      items-center
                      justify-center
                      gap-3
                      text-black
                      px-6
                      py-4
                      rounded-full
                      font-semibold
                      transition-all
                      duration-300
                      hover:scale-105
                    "
                  >
                    <FaWhatsapp />
                    Book Via WhatsApp
                  </a>

                  <button
                    className="
                      flex
                      items-center
                      justify-center
                      gap-3
                      border
                      border-[#D4AF37]
                      text-[#D4AF37]
                      px-6
                      py-4
                      rounded-full
                      transition-all
                      duration-300
                      hover:bg-[#D4AF37]
                      hover:text-black
                    "
                  >
                    View Details
                    <FaArrowRight />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedRooms;