import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

import "swiper/css";
import "swiper/css/pagination";

const reviews = [
  {
    name: "Rahul Sharma",
    country: "India",
    review:
      "Excellent hospitality and a peaceful stay. Very close to the Taj Mahal and perfect for families.",
  },
  {
    name: "Sarah Wilson",
    country: "United Kingdom",
    review:
      "Beautiful hotel with friendly staff. The rooms were comfortable and the location was fantastic.",
  },
  {
    name: "David Miller",
    country: "United States",
    review:
      "A wonderful experience in Agra. Clean rooms, great service and an elegant atmosphere.",
  },
  {
    name: "Priya Gupta",
    country: "India",
    review:
      "Loved the ambience and hospitality. Highly recommended for couples and tourists.",
  },
];

const ReviewsSection = () => {
  return (
    <section className="reveal py-20 lg:py-28 bg-[#0A0A0A] overflow-hidden">
      <div className="container-xl px-5 mx-auto">
        {/* Heading */}
        <div className="flex flex-col items-center text-center mb-16 lg:mb-20">
          <p className="text-[#D4AF37] uppercase tracking-[6px] text-sm mb-4">
            Testimonials
          </p>

          <h2
            className="text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] mb-6 max-w-[800px]"
            style={{
              fontFamily: "Cinzel",
            }}
          >
            What Our Guests Say
          </h2>

          <div className="w-24 h-[2px] bg-[#D4AF37]" />
        </div>

        {/* Slider */}
        <Swiper
          modules={[Autoplay, Pagination]}
          className="!pb-16"
          spaceBetween={30}
          loop
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1280: {
              slidesPerView: 3,
            },
          }}
        >
          {reviews.map((item, index) => (
            <SwiperSlide key={index} className="h-auto">
              <div
                className="
                  h-full
                  min-h-[370px]
                  bg-[#151515]
                  border
                  border-[#D4AF37]/20
                  rounded-[30px]
                  p-8
                  flex
                  flex-col
                  transition-all
                  duration-500
                  hover:border-[#D4AF37]
                  hover:-translate-y-3
                  hover:shadow-[0_25px_60px_rgba(212,175,55,0.18)]
                "
              >
                {/* Quote Icon */}
                <div className="mb-6">
                  <FaQuoteLeft className="text-[#D4AF37] text-4xl opacity-70" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 text-[#D4AF37] mb-6">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="text-base" />
                  ))}
                </div>

                {/* Review */}
                <p className="text-gray-300 text-[15px] leading-8 flex-1">
                  {item.review}
                </p>

                {/* User Info */}
                <div className="mt-auto pt-8">
                  <div className="w-14 h-[1px] bg-[#D4AF37]/40 mb-5"></div>

                  <h3
                    className="text-2xl text-white mb-2"
                    style={{
                      fontFamily: "Playfair Display",
                    }}
                  >
                    {item.name}
                  </h3>

                  <p className="text-[#D4AF37] text-xs uppercase tracking-[3px]">
                    {item.country}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Pagination Styling */}
      <style jsx>{`
        .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          background: #555;
          opacity: 1;
          transition: all 0.4s ease;
        }

        .swiper-pagination-bullet-active {
          width: 30px;
          border-radius: 20px;
          background: #d4af37;
        }
      `}</style>
    </section>
  );
};

export default ReviewsSection;