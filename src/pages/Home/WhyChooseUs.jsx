import {
  FaWifi,
  FaParking,
  FaSnowflake,
  FaChild,
  FaSmokingBan,
  FaConciergeBell,
  FaMapMarkerAlt,
  FaShieldAlt,
} from "react-icons/fa";

const features = [
  {
    icon: <FaMapMarkerAlt />,
    title: "3 KM From Taj Mahal",
  },
  {
    icon: <FaWifi />,
    title: "Free Wi-Fi",
  },
  {
    icon: <FaParking />,
    title: "Secure Parking",
  },
  {
    icon: <FaSnowflake />,
    title: "Air-Conditioned Rooms",
  },
  {
    icon: <FaChild />,
    title: "Family Friendly",
  },
  {
    icon: <FaSmokingBan />,
    title: "Smoke-Free Property",
  },
  {
    icon: <FaConciergeBell />,
    title: "24×7 Available For Guests",
  },
  {
    icon: <FaShieldAlt />,
    title: "Safe & Secure Stay",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="reveal py-20 lg:py-28 bg-[#111111] overflow-hidden">
      <div className="w-full px-6 lg:px-12">
        {/* Heading */}
        <div
  className="
    w-full
    flex
    flex-col
    items-center
    justify-center
    text-center
    mb-16
    lg:mb-20
  "
>
          <p className="text-[#D4AF37] uppercase tracking-[6px] text-sm mb-4">
            Why Choose Us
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
    mx-auto
  "
  style={{
    fontFamily: "Cinzel",
  }}
>
  Luxury Beyond Expectations
</h2>
          <div className="w-24 h-[2px] bg-[#D4AF37] mx-auto" />
        </div>

        {/* Cards Wrapper */}
        <div className="flex justify-center">
          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-4
              gap-6
              w-full
              max-w-[1500px]
            "
          >
            {features.map((item, index) => (
              <div
                key={index}
                className="
                  stagger-card
                  group
                  bg-[#181818]
                  border
                  border-yellow-600/20
                  rounded-[30px]
                  p-8
                  min-h-[280px]
                  flex
                  flex-col
                  items-center
                  justify-center
                  text-center
                  transition-all
                  duration-500
                  hover:-translate-y-3
                  hover:border-[#D4AF37]
                  hover:shadow-[0_0_45px_rgba(212,175,55,0.18)]
                "
              >
                {/* Icon */}
                <div
                  className="
                    w-24
                    h-24
                    rounded-full
                    bg-black
                    border
                    border-yellow-600/20
                    text-[#D4AF37]
                    text-4xl
                    flex
                    items-center
                    justify-center
                    mb-8
                    transition-all
                    duration-500
                    group-hover:scale-110
                    group-hover:rotate-6
                    group-hover:border-[#D4AF37]
                  "
                >
                  {item.icon}
                </div>

                {/* Title */}
                <h3
                  className="
                    text-white
                    text-lg
                    lg:text-xl
                    font-medium
                    leading-8
                  "
                >
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;