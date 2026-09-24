import React from "react";
import { Link as ScrollLink } from "react-scroll";
import { FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { name: "Home", target: "home" },
    { name: "About", target: "about" },
    { name: "Experience", target: "experience" },
    { name: "Skills", target: "skills" },
    { name: "Projects", target: "projects" },
    { name: "Blog", target: "blog" },
    { name: "Contact", target: "contact" }
  ];

  return (
    <footer className="bg-white dark:bg-gray-950 py-12 border-t border-gray-200/50 dark:border-gray-900/50 print:hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Brand Info */}
          <div className="text-center md:text-left">
            <ScrollLink
              to="home"
              smooth={true}
              duration={500}
              tabIndex={0}
              className="text-xl font-bold text-gray-900 dark:text-white cursor-pointer hover:text-yellow-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2 rounded-lg"
            >
              Mit Bhavsar
            </ScrollLink>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 font-medium">
              Odoo Developer & Full-Stack Engineer
            </p>
          </div>

          {/* Nav Quicklinks */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold">
            {links.map((link) => (
              <ScrollLink
                key={link.target}
                to={link.target}
                smooth={true}
                offset={-70}
                duration={500}
                tabIndex={0}
                className="text-gray-600 dark:text-gray-400 hover:text-yellow-500 dark:hover:text-yellow-400 transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2 rounded-md"
              >
                {link.name}
              </ScrollLink>
            ))}
          </div>

          {/* Social icons */}
          <div className="flex gap-4">
            <a
              href="https://wa.me/7874221860"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="p-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 dark:bg-gray-900 dark:hover:bg-gray-800 text-green-500 hover:scale-105 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2"
            >
              <FaWhatsapp size={20} />
            </a>
            <a
              href="https://linkedin.com/in/mit-bhavsar"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 dark:bg-gray-900 dark:hover:bg-gray-800 text-blue-500 hover:scale-105 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2"
            >
              <FaLinkedin size={20} />
            </a>
            <a
              href="https://github.com/mitbhavsaar"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 dark:bg-gray-900 dark:hover:bg-gray-800 text-gray-800 dark:text-white hover:scale-105 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2"
            >
              <FaGithub size={20} />
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center mt-10 pt-8 border-t border-gray-150/10 gap-4 text-xs text-gray-500 dark:text-gray-400">
          <p>© {currentYear} Mit Bhavsar. All rights reserved.</p>
          <p className="font-semibold">
            Built with <span className="text-accent-light dark:text-yellow-400">React</span>, <span className="text-accent-light dark:text-yellow-400">Express</span>, <span className="text-accent-light dark:text-yellow-400">MongoDB</span> & <span className="text-accent-light dark:text-yellow-400">Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
