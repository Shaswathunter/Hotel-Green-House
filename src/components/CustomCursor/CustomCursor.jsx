import { useEffect, useRef } from "react";
import gsap from "gsap";

const CustomCursor = () => {
  const cursorRef = useRef(null);

  useEffect(() => {
    // Mobile par disable
    if (window.innerWidth < 1024) return;

    const moveCursor = (e) => {
      gsap.to(cursorRef.current, {
        x: e.clientX - 12,
        y: e.clientY - 12,
        duration: 0.2,
        ease: "power3.out",
      });
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener(
        "mousemove",
        moveCursor
      );
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="
        hidden
        lg:block
        fixed
        top-0
        left-0
        w-6
        h-6
        rounded-full
        border
        border-[#D4AF37]
        pointer-events-none
        z-[9999]
      "
    />
  );
};

export default CustomCursor;