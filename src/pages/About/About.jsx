import aboutImg from "../../assets/images/about.jpg";
import owner1 from "../../assets/images/gallery/owner11.jpeg";
import owner2 from "../../assets/images/gallery/owner22.jpeg";
import owner3 from "../../assets/images/gallery/owner33.jpeg";

const owners = [
  {
    image: owner1,
    name: "Shailendra Singh",
    title: "Founder & Director",
  },
  {
    image: owner2,
    name: "Aman Faujdar",
    title: "Managing Director",
  },
  {
    image: owner3,
    name: "Nitesh Chaudhary",
    title: "Managing Director",
  },
];

const AboutSection = () => {
  return (
    <section className="reveal py-24 lg:py-32 bg-[#0A0A0A] overflow-hidden">
      <div className="container-xl">
        <div
          className="
            grid
            lg:grid-cols-2
            gap-16
            xl:gap-24
            items-center
          "
        >
          {/* LEFT SIDE - OWNERS */}
          <div className="w-full">
            <div className="flex flex-col gap-5">
              {owners.map((owner, index) => (
                <div
                  key={index}
                  className="
                    group
                    bg-gradient-to-br
                    from-[#161616]
                    to-[#1F1F1F]
                    border
                    border-[#D4AF37]/20
                    rounded-[28px]
                    p-5
                    flex
                    items-center
                    gap-5
                    transition-all
                    duration-500
                    hover:border-[#D4AF37]
                    hover:-translate-y-2
                    hover:shadow-[0_0_40px_rgba(212,175,55,0.12)]
                  "
                >
                  {/* Owner Image */}
                  <div
                    className="
                      w-[110px]
                      h-[140px]
                      md:w-[140px]
                      md:h-[180px]
                      rounded-[22px]
                      overflow-hidden
                      border
                      border-[#D4AF37]/20
                      shrink-0
                    "
                  >
                    <img
                      src={owner.image}
                      alt={owner.name}
                      className="
                        w-full
                        h-full
                        object-cover
                        transition-all
                        duration-500
                        group-hover:scale-105
                      "
                    />
                  </div>

                  {/* Owner Info */}
                  <div className="flex-1">
                    <h3
                      className="
                        text-white
                        text-xl
                        md:text-2xl
                        mb-2
                      "
                      style={{
                        fontFamily:
                          "Playfair Display",
                      }}
                    >
                      {owner.name}
                    </h3>

                    <p className="text-[#D4AF37] mb-4">
                      {owner.title}
                    </p>

                    <div className="w-16 h-[2px] bg-[#D4AF37]/60" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE - TEXT WITH IMAGE BACKGROUND */}
          <div
            className="
              relative
              w-full
              min-h-[650px]
              flex
              flex-col
              items-center
              justify-center
              text-center
              rounded-[40px]
              overflow-hidden
              p-8
              md:p-12
              lg:p-16
            "
          >
            {/* Background Image */}
            <img
              src={aboutImg}
              alt="Hotel Green House"
              className="
                absolute
                inset-0
                w-full
                h-full
                object-cover
                opacity-20
                scale-110
                -z-10
              "
            />

            {/* Overlay */}
            <div
              className="
                absolute
                inset-0
                bg-black/75
                -z-10
              "
            />

            <p className="text-[#D4AF37] uppercase tracking-[6px] text-sm mb-5">
              Welcome To
            </p>

            <h2
              className="
                text-4xl
                sm:text-5xl
                lg:text-6xl
                text-white
                leading-[1.1]
                mb-6
              "
              style={{
                fontFamily: "Cinzel",
              }}
            >
              Hotel Green House
            </h2>

            <div className="w-24 h-[2px] bg-[#D4AF37] mb-8" />

            <p
              className="
                text-gray-300
                text-base
                md:text-lg
                leading-9
                mb-8
                max-w-[650px]
              "
            >
              Experience comfort and luxury just
              3 KM from the Taj Mahal. Hotel Green
              House offers a premium stay
              experience for couples, families,
              luxury travelers and international
              guests visiting Agra.
            </p>

            <p
              className="
                text-gray-300
                text-base
                md:text-lg
                leading-9
                mb-12
                max-w-[650px]
              "
            >
              Enjoy modern amenities including
              Wi-Fi, secure parking,
              air-conditioned rooms, laundry
              service and a peaceful
              family-friendly environment designed
              to make every stay memorable.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-12">
              <div className="text-center">
                <h3 className="text-4xl text-[#D4AF37] mb-3">
                  3 KM
                </h3>

                <p className="text-gray-300">
                  From Taj Mahal
                </p>
              </div>

              <div className="text-center">
                <h3 className="text-4xl text-[#D4AF37] mb-3">
                  24×7
                </h3>

                <p className="text-gray-300">
                  Available For Guests
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;