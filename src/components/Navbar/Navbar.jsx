import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import navLinks from "../../data/navLinks";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = open
      ? "hidden"
      : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close menu on desktop resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setOpen(false);
      }
    };

    window.addEventListener(
      "resize",
      handleResize
    );

    return () =>
      window.removeEventListener(
        "resize",
        handleResize
      );
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <header
        className={`
          fixed
          top-0
          left-0
          right-0
          w-full
          z-[999]
          transition-all
          duration-500
          ${
            scrolled
              ? "bg-black/70 backdrop-blur-xl border-b border-[#D4AF37]/20"
              : "bg-transparent"
          }
        `}
      >
        <div
          className="
            container-xl
            h-16
            md:h-20
            flex
            items-center
            justify-between
          "
        >
          {/* LOGO */}
          <Link
            to="/"
            className="shrink-0"
          >
            <h1
              className="
                text-lg
                sm:text-xl
                md:text-2xl
                lg:text-3xl
                text-[#D4AF37]
                whitespace-nowrap
              "
              style={{
                fontFamily: "Cinzel",
              }}
            >
              Hotel Green House
            </h1>
          </Link>

          {/* DESKTOP NAV */}
          <nav
            className="
              hidden
              lg:flex
              flex-1
              justify-center
              items-center
              gap-8
              xl:gap-10
              mx-10
            "
          >
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `
                    relative
                    text-xs
                    xl:text-sm
                    uppercase
                    tracking-[2px]
                    font-medium
                    transition-all
                    duration-300
                    after:absolute
                    after:left-0
                    after:-bottom-2
                    after:h-[1px]
                    after:bg-[#D4AF37]
                    after:transition-all
                    after:duration-300
                    ${
                      isActive
                        ? "text-[#D4AF37] after:w-full"
                        : "text-white hover:text-[#D4AF37] after:w-0 hover:after:w-full"
                    }
                  `
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* BOOK NOW BUTTON */}
          <a
            href="https://wa.me/916397281698"
            target="_blank"
            rel="noreferrer"
            className="
              hidden
              lg:flex
              items-center
              justify-center
              h-11
              px-6
              text-black
              font-semibold
              transition-all
              duration-300
              hover:scale-105
              shrink-0
            "
          >
            Book Now
          </a>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() =>
              setOpen(!open)
            }
            className="
              lg:hidden
              text-[#D4AF37]
              text-[28px]
              flex
              items-center
              justify-center
            "
          >
            {open ? (
              <FaTimes />
            ) : (
              <FaBars />
            )}
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <div
        className={`
          fixed
          inset-0
          z-[998]
          bg-black/95
          backdrop-blur-xl
          flex
          flex-col
          items-center
          justify-center
          gap-8
          transition-all
          duration-500
          ${
            open
              ? "opacity-100 visible"
              : "opacity-0 invisible"
          }
        `}
      >
        {navLinks.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() =>
              setOpen(false)
            }
            className={({ isActive }) =>
              `
                text-2xl
                sm:text-3xl
                transition-all
                duration-300
                ${
                  isActive
                    ? "text-[#D4AF37]"
                    : "text-white hover:text-[#D4AF37]"
                }
              `
            }
            style={{
              fontFamily:
                "Playfair Display",
            }}
          >
            {item.name}
          </NavLink>
        ))}

        <a
          href="https://wa.me/916397281698"
          target="_blank"
          rel="noreferrer"
          onClick={() =>
            setOpen(false)
          }
          className="
            mt-4
            px-8
            py-4
            rounded-full
            text-black
            font-semibold
            transition-all
            duration-300
            hover:scale-105
          "
        >
          Book Now
        </a>
      </div>
    </>
  );
};

export default Navbar;