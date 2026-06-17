import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

import gallery1 from "../../assets/images/gallery/gallery1.jpeg";
import gallery2 from "../../assets/images/gallery/gallery2.jpeg";
import gallery3 from "../../assets/images/gallery/gallery3.jpeg";
import gallery4 from "../../assets/images/gallery/gallery4.jpeg";
import gallery5 from "../../assets/images/gallery/gallery5.jpeg";
import gallery6 from "../../assets/images/gallery/gallery6.jpeg";
import gallery7 from "../../assets/images/gallery/gallery7.jpg";
import gallery8 from "../../assets/images/gallery/gallery8.jpg";

const images = [
  gallery1,
  gallery2,
  gallery3,
  gallery4,
  gallery5,
  gallery6,
  gallery7,
  gallery8,
];

const GalleryPreview = () => {
  return (
<section
  className="
    reveal
    pt-32
    lg:pt-40
    pb-20
    lg:pb-28
    bg-[#111111]
    overflow-hidden
  "
>      <div className="container-xl">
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
            Gallery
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
            Discover Hotel Green House
          </h2>

          <div className="w-24 h-[2px] bg-[#D4AF37]" />
        </div>

        {/* Gallery */}
        <div className="flex justify-center">
          <div
            className="
              grid
              grid-cols-2
              md:grid-cols-3
              lg:grid-cols-4
              gap-5
              xl:gap-6
              w-full
              max-w-[1500px]
            "
          >
            {images.map((img, index) => (
              <div
                key={index}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-[28px]
                  h-[180px]
                  sm:h-[220px]
                  lg:h-[260px]
                  border
                  border-yellow-600/20
                  cursor-pointer
                "
              >
                {/* Overlay */}
                <div
                  className="
                    absolute
                    inset-0
                    bg-black/20
                    z-10
                    transition-all
                    duration-500
                    group-hover:bg-black/45
                  "
                />

                {/* Image */}
                <img
                  src={img}
                  alt={`gallery-${index + 1}`}
                  loading="lazy"
                  className="
                    w-full
                    h-full
                    object-cover
                    transition-all
                    duration-700
                    group-hover:scale-110
                    group-hover:brightness-75
                  "
                />
              </div>
            ))}
          </div>
        </div>

        {/* Button */}
        <div className="flex justify-center mt-14 lg:mt-16">
          <Link
            to="/gallery"
            className="
              h-14
              px-8
              rounded-full
              border
              border-[#D4AF37]
              text-[#D4AF37]
              flex
              items-center
              gap-3
              transition-all
              duration-300
              hover:bg-[#D4AF37]
              hover:text-black
              hover:scale-105
            "
          >
            View Full Gallery
            <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default GalleryPreview;