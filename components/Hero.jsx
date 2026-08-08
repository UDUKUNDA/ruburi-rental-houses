"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

export default function Hero() {
  const parallaxRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.pageYOffset;
        parallaxRef.current.style.transform = `translateY(${scrolled * 0.5}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Parallax Background */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(135deg, #F57C00 0%, #FFC107 50%, #4CAF50 100%)",
          opacity: 0.1,
        }}
      />

      {/* Animated Background Shapes */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-20 left-10 w-72 h-72 bg-ruburi-orange/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-ruburi-green/10 rounded-full blur-3xl"
        />
      </div>

      {/* Hero Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-ruburi-orange via-ruburi-yellow to-ruburi-green bg-clip-text text-transparent">
                Ruburi
              </span>
              <br />
              <span className="text-ruburi-dark">Rental Houses</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl md:text-2xl text-ruburi-dark/80 mb-8 max-w-2xl mx-auto"
          >
            Amazu meza yo gukodesha muri Susa-Musanze kwa Ruburi.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#download"
              className="px-8 py-4 bg-gradient-to-r from-ruburi-orange to-ruburi-yellow text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all"
            >
              Sinyisha Amasezerano
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#terms"
              className="px-8 py-4 bg-white/90 backdrop-blur text-ruburi-dark font-bold rounded-full shadow-lg hover:shadow-xl transition-all border-2 border-ruburi-orange/20"
            >
              Soma Amasezerano 
            </motion.a>
          </motion.div>

          {/* Animated Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="grid grid-cols-3 gap-4 mt-12 max-w-2xl mx-auto"
          >
            {[
              { number: "50+", label: "Amazu" },
              { number: "100+", label: "Abakiriye" },
              { number: "4.8★", label: "ratings zacu" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="bg-white/80 backdrop-blur rounded-xl p-4 shadow-lg"
              >
                <div className="text-2xl font-bold text-ruburi-orange">
                  {stat.number}
                </div>
                <div className="text-sm text-ruburi-dark/70">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 border-2 border-ruburi-orange rounded-full flex justify-center">
          <div className="w-1 h-2 bg-ruburi-orange rounded-full mt-2 animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}