import { motion } from "framer-motion";

const Loader = () => {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: {
          duration: 1,
        },
      }}
    >
      {/* Background Glow */}

      <div className="absolute w-[350px] h-[350px] rounded-full bg-yellow-500/10 blur-[120px]" />

      {/* Content */}

      <div className="text-center z-10">
        <motion.h1
          initial={{
            opacity: 0,
            y: 50,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          className="text-5xl md:text-7xl text-yellow-500"
          style={{
            fontFamily: "Cinzel",
          }}
        >
          Hotel Green House
        </motion.h1>

        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 0.7,
            duration: 1,
          }}
          className="mt-5 text-gray-300 tracking-[4px]"
        >
          LUXURY STAYS • TIMELESS MEMORIES
        </motion.p>
      </div>
    </motion.div>
  );
};

export default Loader;