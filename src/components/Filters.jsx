import React from "react";
import { motion } from "framer-motion";

// Parent animation
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }, // reveal one by one
  },
};

// Child animation
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const Filters = () => {
  return (
    <section className="bg-white dark:bg-gray-800 py-6 border-b border-gray-200 dark:border-gray-700 transition-colors duration-300">
      <div className="container mx-auto px-4">
        {/* Animated Flex Wrapper */}
        <motion.div
          className="flex flex-wrap items-center gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {/* Genre */}
          <motion.div className="flex items-center space-x-2" variants={itemVariants}>
            <label className="text-gray-700 dark:text-gray-300 font-medium">
              Genre:
            </label>
            <select className="border border-gray-300 dark:border-gray-600 rounded px-3 py-1 bg-white dark:bg-gray-700 text-sm">
              <option>All Genres</option>
              <option>Action</option>
              <option>Comedy</option>
              <option>Drama</option>
              <option>Horror</option>
              <option>Romance</option>
              <option>Sci-Fi</option>
            </select>
          </motion.div>

          {/* Date */}
          <motion.div className="flex items-center space-x-2" variants={itemVariants}>
            <label className="text-gray-700 dark:text-gray-300 font-medium">
              Date:
            </label>
            <select className="border border-gray-300 dark:border-gray-600 rounded px-3 py-1 bg-white dark:bg-gray-700 text-sm">
              <option>Today</option>
              <option>Tomorrow</option>
              <option>This Weekend</option>
              <option>Next Week</option>
            </select>
          </motion.div>

          {/* Language */}
          <motion.div className="flex items-center space-x-2" variants={itemVariants}>
            <label className="text-gray-700 dark:text-gray-300 font-medium">
              Language:
            </label>
            <select className="border border-gray-300 dark:border-gray-600 rounded px-3 py-1 bg-white dark:bg-gray-700 text-sm">
              <option>All Languages</option>
              <option>Hindi</option>
              <option>English</option>
              <option>Tamil</option>
              <option>Telugu</option>
              <option>Kannada</option>
              <option>Malayalam</option>
            </select>
          </motion.div>

          {/* Apply Button */}
          <motion.button
            variants={itemVariants}
            className="ml-auto bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-5 py-2 rounded-lg shadow-md hover:shadow-lg transition-all"
          >
            Apply Filters
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Filters;
