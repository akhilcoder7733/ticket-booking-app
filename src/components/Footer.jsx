import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white pt-12 pb-6 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold mb-4">BookMyShow</h3>
            <p className="text-gray-400 text-sm mb-4">
              Your one-stop destination for movie tickets, events, and
              entertainment experiences.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              {["Movies", "Theaters", "Events", "Offers", "Gift Cards"].map(
                (link, i) => (
                  <li key={i}>
                    <a href="#" className="hover:text-white transition">
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-bold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-400">
              {[
                "Help Center",
                "Contact Us",
                "FAQs",
                "Terms & Conditions",
                "Privacy Policy",
              ].map((link, i) => (
                <li key={i}>
                  <a href="#" className="hover:text-white transition">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Download App */}
          <div>
            <h3 className="text-lg font-bold mb-4">Download Our App</h3>
            <p className="text-gray-400 text-sm mb-4">
              Get the app on your device for a seamless experience.
            </p>
            <div className="flex space-x-3">
              <a
                href="#"
                className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded flex items-center transition"
              >
                <i className="fab fa-apple mr-2"></i>
                <span>App Store</span>
              </a>
              <a
                href="#"
                className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded flex items-center transition"
              >
                <i className="fab fa-google-play mr-2"></i>
                <span>Play Store</span>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
          <p>&copy; 2023 BookMyShow. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
