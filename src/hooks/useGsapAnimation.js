import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const useGsapAnimations = () => {
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section Reveal
      gsap.utils
        .toArray(".reveal")
        .forEach((section) => {
          gsap.from(section, {
            y: 100,
            opacity: 0,
            duration: 1.2,
            ease: "power4.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
            },
          });
        });

      // Cards Stagger
      gsap.utils
        .toArray(".stagger-card")
        .forEach((card) => {
          gsap.from(card, {
            y: 80,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
            },
          });
        });

      // Image Zoom
      gsap.utils
        .toArray(".zoom-image")
        .forEach((img) => {
          gsap.from(img, {
            scale: 1.2,
            opacity: 0,
            duration: 1.4,
            ease: "power3.out",
            scrollTrigger: {
              trigger: img,
              start: "top 85%",
            },
          });
        });
    });

    return () => ctx.revert();
  }, []);
};

export default useGsapAnimations;