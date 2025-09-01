import React, { useEffect } from "react";
import TheaterCard from "../components/TheaterCard";
import RevealWrapper from "./RevealWrapper";

const theaters = [
  {
    name: "PVR Cinemas",
    location: "City Mall",
    distance: "2.3 km",
    facilities: ["IMAX", "4DX", "3D"],
    rating: "4.2",
    reviews: "(1.2k reviews)",
  },
  {
    name: "INOX",
    location: "Central Plaza",
    distance: "1.8 km",
    facilities: ["IMAX", "VIP"],
    rating: "4.5",
    reviews: "(987 reviews)",
  },
  {
    name: "Cinepolis",
    location: "Grand Mall",
    distance: "3.1 km",
    facilities: ["4DX", "Premium"],
    rating: "4.3",
    reviews: "(756 reviews)",
  },
];

const Theaters = () => {
  useEffect(() => {
    document.title = "Theaters - Terminal Wizard";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <section className="py-12 bg-white dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <RevealWrapper>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">
            Popular Theaters Near You
          </h2>
        </RevealWrapper>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {theaters.map((theater, i) => (
            <RevealWrapper key={i} delay={i * 0.2}>
              <TheaterCard {...theater} />
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Theaters;
