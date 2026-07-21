import React, { useEffect, useRef } from "react";
import { Link as ScrollLink } from "react-scroll";
import pdf from "./Pdf/MIT_BHAVSAR_Resume.pdf";
import { FaWhatsapp, FaLinkedin, FaGithub, FaAngleDown } from "react-icons/fa";
import Typed from "typed.js";
import { motion } from "framer-motion";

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
          <span className="text-yellow-600 dark:text-yellow-400 font-bold uppercase tracking-widest text-sm mb-3">
            Available for Opportunities
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight">
            Hi, I'm <span className="bg-gradient-to-r from-yellow-500 to-amber-600 bg-clip-text text-transparent">Mit Bhavsar</span>
          </h1>
          
          <h2 className="text-xl sm:text-2xl font-bold text-gray-600 dark:text-gray-300 mt-4 min-h-[40px]">
            I am a <span ref={el} className="text-yellow-600 dark:text-yellow-400" />
          </h2>

          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 mt-6 leading-relaxed">
            Specializing in designing, customizing, and scaling Odoo ERP integrations. I build custom modules, OWL widgets, high-performance database models, and modern React web applications.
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
                className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer block"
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
              className="border-2 border-gray-300 dark:border-gray-700 hover:border-yellow-500 dark:hover:border-yellow-400 text-gray-800 dark:text-white font-bold py-3 px-8 rounded-xl transition-all block"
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
                className={`p-3 rounded-xl bg-white dark:bg-gray-900 shadow-md border border-gray-150/10 ${social.color} block`}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right Section (Profile Image) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Outer glowing border ring */}
          <div className="absolute inset-0 bg-gradient-to-tr from-yellow-500 to-blue-500 rounded-full blur-xl opacity-30 animate-pulse"></div>
          
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-yellow-500/50 shadow-2xl glass-panel flex items-center justify-center p-2">
            <img
              src="/assets/images/mit.png"
              alt="Mit Bhavsar"
              onError={(e) => {
                e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80";
              }}
              className="w-full h-full object-cover rounded-full"
            />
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
