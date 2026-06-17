const Rooms = () => {
  return (
    <section
      className="
        min-h-screen
        pt-32
        lg:pt-40
        pb-20
        bg-[#0A0A0A]
        overflow-hidden
        w-full
      "
    >
      <div className="container-xl">
        {/* Heading */}
      <div className="text-center flex flex-col items-center mb-20">
  <p className="text-[#D4AF37] uppercase tracking-[6px] text-sm mb-4">
    Our Rooms
  </p>

  <h1
    className="
      text-4xl
      sm:text-5xl
      lg:text-6xl
      text-white
      mb-6
      leading-[1.1]
    "
    style={{ fontFamily: "Cinzel" }}
  >
    Stay In Comfort & Elegance
  </h1>

  <div className="w-24 h-[2px] bg-[#D4AF37] mb-8" />

  <p
    className="
      text-gray-400
      max-w-2xl
      leading-8
      text-base
      md:text-lg
      text-center
    "
  >
    Explore our premium rooms designed for
    comfort, luxury and a memorable stay
    experience at Hotel Green House.
  </p>
</div>
        {/* Temporary Content */}
        <div
          className="
            w-full
            min-h-[320px]
            rounded-[32px]
            bg-[#181818]
            border
            border-[#D4AF37]/20
            flex
            items-center
            justify-center
            shadow-[0_20px_60px_rgba(0,0,0,0.35)]
          "
        >
          <p
            className="
              text-gray-400
              text-xl
              md:text-2xl
              text-center
            "
            style={{
              fontFamily:
                "Playfair Display",
            }}
          >
            Rooms Coming Soon...
          </p>
        </div>
      </div>
    </section>
  );
};

export default Rooms;