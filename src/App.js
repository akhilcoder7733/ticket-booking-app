import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./index.css";
import Home from "./pages/Home";
import Movies from "./components/Movies";
import Theaters from "./components/Theaters";
import Events from "./pages/Events";
import Offers from "./pages/Offers";
import "aos/dist/aos.css";
import AOS from "aos";
import { useEffect } from "react";

function App() {
   useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-out-cubic" });
  }, []);
  return (
   <Router>
      <div className="bg-gray-100 dark:bg-gray-900 transition-colors duration-300 min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/theaters" element={<Theaters />} />
            <Route path="/events" element={<Events />} />
            <Route path="/offers" element={<Offers />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
