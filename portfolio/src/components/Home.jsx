import React, { useEffect, useRef, lazy, Suspense } from "react";
import { Link as ScrollLink } from "react-scroll";
import pdf from "./Pdf/MIT_BHAVSAR_Resume.pdf";
import { FaWhatsapp, FaLinkedin, FaGithub, FaAngleDown } from "react-icons/fa";
import Typed from "typed.js";
import { motion } from "framer-motion";

const ThreeDCanvas = lazy(() => import("./ThreeDCanvas"));

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  componentDidCatch(error, errorInfo) {
    console.error("ThreeDCanvas render crash caught by boundary:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function Home() {
  const el = useRef(null);

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: [
        "Odoo ERP Specialist",
        "Python Developer",
        "OWL UI Innovator",
        "Full-Stack Engineer"
      ],
      typeSpeed: 50,
      backSpeed: 30,
      loop: true,
      backDelay: 1500
    });
    return () => typed.destroy();
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden"
    >
      <div className="container mx-auto flex flex-col-reverse lg:flex-row justify-around items-center gap-12 z-10 w-full">
        {/* Left Section (Copy & CTAs) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-xl"
        >
          <span className="text-accent-light dark:text-yellow-400 font-bold uppercase tracking-widest text-sm mb-3">
            Available for Opportunities
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight">
            Hi, I'm <span className="bg-gradient-to-r from-yellow-500 to-amber-600 bg-clip-text text-transparent">Mit Bhavsar</span>
          </h1>
          
          <h2 className="text-xl sm:text-2xl font-bold text-gray-600 dark:text-gray-300 mt-4 min-h-[40px]">
            I am a <span ref={el} className="text-accent-light dark:text-yellow-400" />
          </h2>

          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 mt-6 leading-relaxed">
            Odoo Developer specializing in customizing and developing modules across Sales, Inventory, CRM, Purchase, Manufacturing, Accounting, and eCommerce on Odoo 17, 18, and 19.
          </p>

          {/* Action Buttons with Magnetic Springs */}
          <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4">
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <ScrollLink
                to="projects"
                smooth={true}
                duration={500}
                offset={-70}
                tabIndex={0}
                className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2"
              >
                View My Work
              </ScrollLink>
            </motion.div>
            
            <motion.a
              href={pdf}
              download="Mit_Bhavsar_Resume.pdf"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="border-2 border-gray-300 dark:border-gray-700 hover:border-yellow-500 dark:hover:border-yellow-400 text-gray-800 dark:text-white font-bold py-3 px-8 rounded-xl transition-all block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2"
            >
              Download CV
            </motion.a>
          </div>

          {/* Social Links */}
          <div className="mt-10 flex gap-5">
            {[
              { href: "https://linkedin.com/in/mit-bhavsar", icon: <FaLinkedin size={22} />, color: "text-blue-500", label: "LinkedIn" },
              { href: "https://github.com/mitbhavsaar", icon: <FaGithub size={22} />, color: "text-gray-800 dark:text-white", label: "GitHub" },
              { href: "https://wa.me/7874221860", icon: <FaWhatsapp size={22} />, color: "text-green-500", label: "WhatsApp" }
            ].map((social, idx) => (
              <motion.a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                whileHover={{ scale: 1.15, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className={`p-3 rounded-xl bg-white dark:bg-gray-900 shadow-md border border-gray-150/10 ${social.color} block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2`}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right Section (Profile Image with 3D Canvas in Round Form Design) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative flex items-center justify-center w-72 h-72 sm:w-[420px] sm:h-[420px] lg:w-[460px] lg:h-[460px]"
        >
          {/* Outer ambient blur glow */}
          <div className="absolute -inset-4 bg-gradient-to-tr from-yellow-500/25 via-amber-500/20 to-blue-500/15 rounded-full blur-2xl opacity-45 animate-pulse -z-10 pointer-events-none"></div>

          {/* Rotating decorative orbital ring (dashed golden circle) */}
          <div className="absolute -inset-3 sm:-inset-4 rounded-full border border-dashed border-yellow-500/35 animate-spin-slow pointer-events-none"></div>

          {/* Concentric orbit ring with glowing satellite beads */}
          <div className="absolute -inset-1 sm:-inset-1.5 rounded-full border border-yellow-500/20 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-yellow-400 shadow-[0_0_10px_#eab308]"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_10px_#f59e0b]"></div>
          </div>

          {/* Main Round Orb Frame */}
          <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-yellow-500/35 bg-gradient-to-b from-yellow-500/5 via-black/30 to-black/60 backdrop-blur-[2px] shadow-[0_0_50px_-10px_rgba(234,179,8,0.3)] flex items-center justify-center">
            {/* 3D Particle Sphere Background */}
            <ErrorBoundary fallback={null}>
              <Suspense fallback={null}>
                <ThreeDCanvas />
              </Suspense>
            </ErrorBoundary>

            {/* Inner Profile Image Circle */}
            <div className="relative w-44 h-44 sm:w-60 sm:h-60 rounded-full overflow-hidden border-4 border-yellow-500/70 shadow-[0_0_35px_rgba(234,179,8,0.45)] glass-panel flex items-center justify-center p-2 z-10 pointer-events-auto group">
              <img
                src="/assets/images/mit.png"
                alt="Mit Bhavsar"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80";
                }}
                className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Down Arrow indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce print:hidden">
        <ScrollLink to="about" smooth={true} duration={500} offset={-70} className="cursor-pointer text-gray-400 hover:text-yellow-500 transition-colors">
          <FaAngleDown size={28} />
        </ScrollLink>
      </div>
    </section>
  );
}

export default Home;
