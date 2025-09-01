// Hero.jsx
import React from "react";
import RevealWrapper from "./RevealWrapper";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-r from-purple-700 via-indigo-700 to-black text-white min-h-[90vh] flex items-center overflow-hidden">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <RevealWrapper>
          <div>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight drop-shadow-lg">
              Experience Movies Like Never Before
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-lg">
              Dive into the world of cinema with the latest blockbusters,
              timeless classics, and hidden gems — all in stunning detail.
            </p>
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-pink-600 hover:bg-pink-700 rounded-xl shadow-lg transition font-semibold"
              >
                Watch Now
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 border border-white rounded-xl hover:bg-white hover:text-black transition font-semibold"
              >
                Learn More
              </motion.button>
            </div>
          </div>
        </RevealWrapper>

        {/* Right Image */}
        <RevealWrapper delay={0.2}>
          <div className="relative">
            <img
              src="https://image.tmdb.org/t/p/w500/8YFL5QQVPy3AgrEQxNYVSgiPEbe.jpg"
              alt="Movie Poster"
              className="rounded-3xl shadow-2xl w-full max-w-md mx-auto"
            />
            <RevealWrapper delay={0.4}>
              {/* Badge INSIDE the poster */}
              <div className="absolute bottom-4 left-16 bg-pink-600/80 px-4 py-2 rounded-lg text-sm font-medium shadow-md">
                ⭐ 8.5 / 10
              </div>
            </RevealWrapper>
          </div>
        </RevealWrapper>
      </div>

      {/* Decorative gradient glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
    </section>
  );
};

export default Hero;
