import {
  FaWifi,
  FaParking,
  FaSnowflake,
  FaChild,
  FaSmokingBan,
  FaTshirt,
  FaMapMarkerAlt,
  FaConciergeBell,
} from "react-icons/fa";

const amenities = [
  {
    icon: FaWifi,
    title: "Free Wi-Fi",
  },
  {
    icon: FaParking,
    title: "Secure Parking",
  },
  {
    icon: FaSnowflake,
    title: "Air-Conditioned",
  },
  {
    icon: FaTshirt,
    title: "Laundry Service",
  },
  {
    icon: FaChild,
    title: "Child Friendly",
  },
  {
    icon: FaSmokingBan,
    title: "Smoke-Free Property",
  },
  {
    icon: FaMapMarkerAlt,
    title: "3 KM From Taj Mahal",
  },
  {
    icon: FaConciergeBell,
    title: "24×7 Available For Guests",
  },
];

const AmenitiesSection = () => {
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
            Hotel Facilities
          </p>

          <h2
            className="
              text-4xl
              sm:text-5xl
              lg:text-6xl
              text-white
              leading-[1.1]
              mb-6
              max-w-[700px]
            "
            style={{
              fontFamily: "Cinzel",
            }}
          >
            Luxury Amenities
          </h2>

          <div className="w-24 h-[2px] bg-[#D4AF37]" />
        </div>

        {/* Grid */}
        <div className="flex justify-center">
          <div
            className="
              grid
              grid-cols-2
              md:grid-cols-3
              lg:grid-cols-4
              gap-5
              xl:gap-8
              w-full
              max-w-[1500px]
            "
          >
            {amenities.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="
                    stagger-card
                    group
                    bg-[#181818]
                    border
                    border-yellow-600/20
                    rounded-[30px]
                    p-6
                    lg:p-8
                    min-h-[260px]
                    flex
                    flex-col
                    items-center
                    justify-center
                    text-center
                    transition-all
                    duration-500
                    hover:-translate-y-3
                    hover:border-[#D4AF37]
                    hover:shadow-[0_0_45px_rgba(212,175,55,0.15)]
                  "
                >
                  {/* Icon */}
                  <div
                    className="
                      w-20
                      h-20
                      lg:w-24
                      lg:h-24
                      rounded-full
                      bg-black
                      border
                      border-yellow-600/20
                      flex
                      items-center
                      justify-center
                      text-[#D4AF37]
                      text-3xl
                      lg:text-4xl
                      mb-6
                      transition-all
                      duration-500
                      group-hover:scale-110
                      group-hover:rotate-6
                      group-hover:border-[#D4AF37]
                    "
                  >
                    <Icon />
                  </div>

                  {/* Title */}
                  <h3
                    className="
                      text-white
                      text-sm
                      md:text-base
                      lg:text-lg
                      leading-7
                      max-w-[180px]
                    "
                  >
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;