import { useRef, useEffect, useState } from "react";
import heroData from "./heroData";
import { FaWhatsapp, FaPhone } from "react-icons/fa";
import gsap from "gsap";
import ParticlesBackground from "../Particles/ParticlesBackground";

const HeroSlider = () => {
  const [active, setActive] = useState(0);

  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonsRef = useRef(null);

  // Auto Slider
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) =>
        prev === heroData.length - 1
          ? 0
          : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // GSAP Animation
  useEffect(() => {
    if (
      !titleRef.current ||
      !subtitleRef.current ||
      !buttonsRef.current
    )
      return;

    const tl = gsap.timeline();

    tl.fromTo(
      titleRef.current,
      {
        y: 100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power4.out",
      }
    )
      .fromTo(
        subtitleRef.current,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
        },
        "-=0.7"
      )
      .fromTo(
        buttonsRef.current.children,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
        },
        "-=0.5"
      );
  }, [active]);

  const currentSlide = heroData[active];

  return (
    <section
      className="
        relative
        h-screen
        w-full
        overflow-hidden
        isolate
      "
    >
      <ParticlesBackground />

      {/* Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={currentSlide.image}
          alt={currentSlide.title}
          className="
            absolute
            inset-0
            w-full
            h-full
            object-cover
          "
        />

        <div className="absolute inset-0 bg-black/65" />
      </div>

      {/* Content */}
      <div
        className="
          relative
          z-10
          h-full
          w-full
          flex
          items-center
          justify-center
          px-5
          sm:px-8
        "
      >
        <div
          className="
            w-full
            max-w-6xl
            mx-auto
            flex
            flex-col
            items-center
            justify-center
            text-center
          "
        >
          {/* Title */}
          <h1
            ref={titleRef}
            className="
              text-4xl
              sm:text-5xl
              md:text-6xl
              lg:text-8xl
              text-white
              leading-[1.1]
              mb-6
            "
            style={{
              fontFamily: "Cinzel",
            }}
          >
            {currentSlide.title}
          </h1>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="
              text-base
              sm:text-lg
              md:text-xl
              lg:text-2xl
              text-gray-300
              leading-8
              max-w-3xl
              mx-auto
              mb-10
            "
            style={{
              fontFamily:
                "Playfair Display",
            }}
          >
            {currentSlide.subtitle}
          </p>

          {/* Buttons */}
          <div
            ref={buttonsRef}
            className="
              flex
              flex-col
              sm:flex-row
              items-center
              justify-center
              gap-5
            "
          >
            <a
              href="https://wa.me/916397281698"
              target="_blank"
              rel="noreferrer"
              className="
                w-full
                sm:w-auto
                min-w-[240px]
                h-14
                px-8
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
              <FaWhatsapp />
              Book Via WhatsApp
            </a>

            <a
              href="tel:6397281698"
              className="
                w-full
                sm:w-auto
                min-w-[240px]
                h-14
                px-8
                rounded-full
                border
                border-[#D4AF37]
                text-[#D4AF37]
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
              <FaPhone />
              Call Now
            </a>
          </div>
        </div>
      </div>

      {/* Slider Dots */}
      <div
        className="
          absolute
          bottom-6
          md:bottom-12
          left-1/2
          -translate-x-1/2
          flex
          gap-3
          z-20
        "
      >
        {heroData.map((_, index) => (
          <button
            key={index}
            onClick={() =>
              setActive(index)
            }
            className={`
              h-3
              rounded-full
              transition-all
              duration-300
              ${
                active === index
                  ? "bg-[#D4AF37] w-10"
                  : "bg-white/40 w-3"
              }
            `}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div
        className="
          absolute
          bottom-8
          right-6
          hidden
          md:flex
          flex-col
          items-center
          z-20
        "
      >
        <span className="text-white text-xs tracking-[5px] rotate-90 mb-12">
          SCROLL
        </span>

        <div className="w-[2px] h-20 bg-white/20 overflow-hidden">
          <div className="w-full h-8 bg-[#D4AF37] animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;