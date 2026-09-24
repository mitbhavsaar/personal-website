import React, { useState, useEffect, lazy, Suspense } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ChatBot from "./components/ChatBot";
import CustomCursor from "./components/CustomCursor";
import { motion, useScroll, useSpring } from "framer-motion";

// Lazy-loaded below-the-fold components
const Projects = lazy(() => import("./components/Projects"));
const GitHubStats = lazy(() => import("./components/GitHubStats"));
const ResumeSection = lazy(() => import("./components/ResumeSection"));
const Blog = lazy(() => import("./components/Blog"));

function App() {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark" || 
    (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches)
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // Scroll Progress Setup
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-150 min-h-screen transition-colors duration-300 relative grid-bg">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-500 via-amber-500 to-orange-500 origin-left z-50"
        style={{ scaleX }}
      />

      {/* Custom Cursor Halo (Optimized style updates) */}
      <CustomCursor />

      {/* Aurora Lighting Blobs */}
      <div className="aurora-bg">
        <div className="aurora-blob bg-yellow-500/20 w-[40vw] h-[40vw] -top-10 -left-10" />
        <div className="aurora-blob bg-blue-500/15 w-[50vw] h-[50vw] top-[40vh] -right-20" style={{ animationDelay: "2s" }} />
        <div className="aurora-blob bg-pink-500/10 w-[35vw] h-[35vw] bottom-0 left-[20vw]" style={{ animationDelay: "4s" }} />
      </div>

      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      
      {/* Scrollable sections */}
      <main className="w-full relative z-10">
        <Home />
        <About />
        <Experience />
        <Skills />
        <Suspense fallback={<div className="py-20 text-center text-gray-500 animate-pulse font-semibold">Loading Projects...</div>}>
          <Projects />
        </Suspense>
        <Suspense fallback={<div className="py-20 text-center text-gray-500 animate-pulse font-semibold">Loading GitHub Activity...</div>}>
          <GitHubStats />
        </Suspense>
        <Suspense fallback={<div className="py-20 text-center text-gray-500 animate-pulse font-semibold">Loading Resume...</div>}>
          <ResumeSection />
        </Suspense>
        <Suspense fallback={<div className="py-20 text-center text-gray-500 animate-pulse font-semibold">Loading Blog...</div>}>
          <Blog />
        </Suspense>
        <Contact />
      </main>

      <ChatBot />
      <Footer />
    </div>
  );
}

export default App;
