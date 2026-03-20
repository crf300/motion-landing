
"use client"
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function Home() {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 500], [0, 100]);
  const midY = useTransform(scrollY, [0, 500], [0, 150]);  // กลาง
  const frontY = useTransform(scrollY, [0, 500], [0, 200]); // เร็ว
  const smoothBgY = useSpring(bgY, {
    stiffness: 50,
    damping: 20
  });
  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.18
      }
    }
  };

  const item = {
    hidden: {
      opacity: 0,
      y: 40,
      scale: 0.95
    },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };
  return (
    <main className="bg-black text-white">

      {/* HERO */}
      <section className="relative h-screen overflow-hidden">

        {/* BACKGROUND */}
        <motion.div
          style={{ y: smoothBgY }}
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee')] bg-cover bg-center"
        />

        {/* 🟣 Mid Layer (หมอก / gradient / texture) */}
        <motion.div
          style={{ y: midY }}
          className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/70"
        />
        <motion.div
          animate={{ opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-transparent to-blue-500/10"
        />
        {/* CONTENT */}
        <motion.div
          style={{ y: frontY }}
          className="relative z-10 flex items-center justify-center h-full px-6"
        >
          <motion.div
            className="text-center max-w-4xl"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.h1
              variants={item}
              className="text-6xl md:text-8xl font-bold tracking-[0.2em]"
            >
              AWAKENING
            </motion.h1>
            <motion.h2
              variants={item}
              className="mt-6 text-lg md:text-2xl text-gray-300 tracking-wide"
            >
              The New Era Begins
            </motion.h2>
            <motion.p
              variants={item}
              className="mt-6 text-sm md:text-base text-gray-400 max-w-xl mx-auto leading-relaxed"
            >
              Step into a cinematic world where every movement feels alive.
            </motion.p>

            <motion.button
              variants={item}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="mt-10 px-8 py-3 bg-white text-black rounded-full"
            >
              Explore Now
              {/* glow */}
              <span className="absolute inset-0 bg-white opacity-0 hover:opacity-20 transition duration-300 blur-xl" />
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      {/* FEATURES */}
      <section className="min-h-screen flex items-center justify-center border-t border-gray-800">
        <motion.div
          className="text-center max-w-3xl cursor-pointer"
          variants={container}
          initial="hidden"
          whileInView="show"
          whileHover={{ y: -8 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <motion.h2
            variants={item}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-5xl tracking-wide"
          >
            Immersive Combat
          </motion.h2>
          <motion.p
            variants={item}
            transition={{ duration: 0.8 }}
            className="mt-6 text-gray-400"
          >
            Experience fluid and dynamic battles like never before.
          </motion.p>
        </motion.div>
      </section>

      {/* SHOWCASE */}
      <section className="min-h-screen flex items-center justify-center border-t border-gray-800">
        <motion.div
          className="text-center max-w-3xl"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2
            variants={item}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-5xl tracking-wide"
          >
            Explore the World
          </motion.h2>
          <motion.p
            variants={item}
            transition={{ duration: 0.8 }}
            className="mt-6 text-gray-400"
          >
            A vast open world filled with mystery and adventure.
          </motion.p>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="h-screen flex flex-col items-center justify-center border-t border-gray-800">
        <motion.div
          className="text-center max-w-3xl"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2
            variants={item}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-6xl tracking-wide"
          >
            Join the Journey
          </motion.h2>

          <motion.p
            variants={item}
            transition={{ duration: 0.8 }}
            className="mt-6 text-gray-400 max-w-md"
          >
            Begin your adventure today.
          </motion.p>

          <motion.button
            variants={item}
            transition={{ duration: 0.8 }}
            className="mt-10 px-8 py-3 bg-white text-black rounded-full font-semibold hover:scale-105 transition"
          >
            Play Now
          </motion.button>
        </motion.div>
      </section>

    </main>
  );
}
