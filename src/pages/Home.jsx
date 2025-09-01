import React, { useEffect } from 'react'
import Hero from '../components/Hero'
import Filters from '../components/Filters'
import Movies from '../components/Movies'
import Theaters from '../components/Theaters'

function Home() {
  useEffect(() => {
      document.title = "Home - Terminal Wizard";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);
  return (
    <div className="bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <Hero />
      <Filters />
      <Movies />
      <Theaters />
    </div>
  )
}

export default Home
