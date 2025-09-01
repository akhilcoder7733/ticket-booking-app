// Movies.jsx
import React, { useEffect } from "react";
import MovieCard from "./MovieCard";
import RevealWrapper from "./RevealWrapper";

const movies = [
  {
    title: "Oppenheimer",
    img: "https://picsum.photos/seed/movie1/300/450.jpg",
    tag: "IMAX",
    tagColor: "bg-primary",
    rating: "4.7",
    genre: "Biography, Drama",
  },
  {
    title: "Barbie",
    img: "https://picsum.photos/seed/movie2/300/450.jpg",
    tag: "4DX",
    tagColor: "bg-green-600",
    rating: "4.5",
    genre: "Comedy, Fantasy",
  },
  {
    title: "John Wick: Chapter 4",
    img: "https://picsum.photos/seed/movie3/300/450.jpg",
    tag: "3D",
    tagColor: "bg-blue-600",
    rating: "4.6",
    genre: "Action, Thriller",
  },
  {
    title: "Guardians of the Galaxy Vol. 3",
    img: "https://picsum.photos/seed/movie4/300/450.jpg",
    tag: "VIP",
    tagColor: "bg-purple-600",
    rating: "4.4",
    genre: "Adventure, Sci-Fi",
  },
  {
    title: "The Super Mario Bros. Movie",
    img: "https://picsum.photos/seed/movie5/300/450.jpg",
    tag: "Premium",
    tagColor: "bg-orange-600",
    rating: "4.3",
    genre: "Animation, Adventure",
  },
];

const Movies = () => {
  useEffect(() => {
    document.title = "Movies - Terminal Wizard";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <section className="py-12 bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <RevealWrapper>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">
            Now Showing
          </h2>
        </RevealWrapper>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {movies.map((movie, i) => (
            <RevealWrapper key={i} delay={i * 0.15}>
              <MovieCard {...movie} />
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Movies;
