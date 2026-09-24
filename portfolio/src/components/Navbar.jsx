import React, { useState, useEffect } from "react";
import { Link as ScrollLink } from "react-scroll";
import { MdOutlineLightMode, MdDarkMode, MdMenu, MdClose } from "react-icons/md";
import { motion, AnimatePresence } from "framer-motion";

function Navbar({ darkMode, setDarkMode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Monitor scroll for shadow/backdrop intensity
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", target: "home" },
    { name: "About", target: "about" },
    { name: "Experience", target: "experience" },
    { name: "Skills", target: "skills" },
    { name: "Projects", target: "projects" },
    { name: "Blog", target: "blog" },
    { name: "Contact", target: "contact" }
  ];

  return (
    <nav className={`fixed w-full top-0 left-0 z-50 transition-all duration-300 ${
      scrolled 
        ? "bg-white/80 dark:bg-gray-950/80 backdrop-blur-md shadow-lg border-b border-gray-200/20 dark:border-gray-800/20 py-3" 
        : "bg-transparent py-5"
    }`}>
      <div className="container mx-auto flex justify-between items-center px-6">
        {/* Brand Logo */}
        <ScrollLink
          to="home"
          smooth={true}
          duration={500}
          tabIndex={0}
          className="text-2xl font-bold bg-gradient-to-r from-yellow-500 to-amber-600 dark:from-yellow-400 dark:to-amber-500 bg-clip-text text-transparent cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2 rounded-lg"
        >
          Mit Bhavsar
        </ScrollLink>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-semibold">
          {navLinks.map((link) => (
            <ScrollLink
              key={link.target}
              to={link.target}
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
              tabIndex={0}
              activeClass="text-yellow-500 dark:text-yellow-400 font-bold border-b-2 border-yellow-500 dark:border-yellow-400"
              className="text-gray-600 dark:text-gray-300 hover:text-yellow-500 dark:hover:text-yellow-400 transition-all cursor-pointer py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2 rounded-md"
            >
              {link.name}
            </ScrollLink>
          ))}

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle Theme"
            className="p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 dark:bg-gray-900 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2"
          >
            {darkMode ? <MdOutlineLightMode size={20} /> : <MdDarkMode size={20} />}
          </button>
        </div>

        {/* Mobile Nav Button */}
        <div className="flex items-center lg:hidden gap-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle Theme"
            className="p-2 rounded-xl bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2"
          >
            {darkMode ? <MdOutlineLightMode size={20} /> : <MdDarkMode size={20} />}
          </button>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label="Toggle Menu"
            className="p-2 rounded-xl bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2"
          >
            {isOpen ? <MdClose size={24} /> : <MdMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden w-full bg-white dark:bg-gray-950 border-b border-gray-200/50 dark:border-gray-850/50 overflow-hidden"
          >
            <div className="flex flex-col px-6 py-4 space-y-4">
              {navLinks.map((link) => (
                <ScrollLink
                  key={link.target}
                  to={link.target}
                  spy={true}
                  smooth={true}
                  offset={-70}
                  duration={500}
                  tabIndex={0}
                  activeClass="text-yellow-500 dark:text-yellow-400 font-bold"
                  onClick={() => setIsOpen(false)}
                  className="text-base text-gray-700 dark:text-gray-300 hover:text-yellow-500 dark:hover:text-yellow-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2 rounded-md"
                >
                  {link.name}
                </ScrollLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;
