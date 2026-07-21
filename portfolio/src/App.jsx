import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import GitHubStats from "./components/GitHubStats";
import ResumeSection from "./components/ResumeSection";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ChatBot from "./components/ChatBot";
import { motion, useScroll, useSpring } from "framer-motion";

function App() {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark" || 
    (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches)
  );

  // Custom Cursor state
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVisible, setCursorVisible] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // Track Mouse Position
  useEffect(() => {
    // Check if device supports touch
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (isTouchDevice) return;

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!cursorVisible) setCursorVisible(true);
    };

    const handleMouseLeave = () => {
      setCursorVisible(false);
    };

    const handleHoverStart = (e) => {
      const target = e.target;
      if (
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("a") ||
        target.closest("button") ||
        target.classList.contains("cursor-pointer")
      ) {
        setIsHoveringInteractive(true);
      } else {
        setIsHoveringInteractive(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mouseover", handleHoverStart);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mouseover", handleHoverStart);
    };
  }, [cursorVisible]);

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

      {/* Custom Cursor Halo */}
      {cursorVisible && (
        <motion.div
          className="fixed pointer-events-none z-[9999] hidden lg:block rounded-full border-2 border-yellow-500"
          animate={{
            x: mousePosition.x - (isHoveringInteractive ? 20 : 12),
            y: mousePosition.y - (isHoveringInteractive ? 20 : 12),
            width: isHoveringInteractive ? 40 : 24,
            height: isHoveringInteractive ? 40 : 24,
            backgroundColor: isHoveringInteractive ? "rgba(234, 179, 8, 0.15)" : "rgba(234, 179, 8, 0)"
          }}
          transition={{ type: "spring", stiffness: 350, damping: 25, mass: 0.2 }}
        />
      )}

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
        <Projects />
        <GitHubStats />
        <ResumeSection />
        <Blog />
        <Contact />
      </main>

      <ChatBot />
      <Footer />
    </div>
  );
}

export default App;
