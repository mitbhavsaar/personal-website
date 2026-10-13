import React from "react";
import { Link as ScrollLink } from "react-scroll";
import { motion } from "framer-motion";
import { FaCode, FaRocket, FaDatabase, FaUsers, FaCoffee, FaTerminal, FaBug, FaCodeBranch } from "react-icons/fa";

function About() {
  const highlights = [
    {
      icon: <FaCode className="text-yellow-500" size={20} />,
      title: "ERP Customization",
      desc: "Customizing Odoo's native modules to build bespoke business pipelines."
    },
    {
      icon: <FaDatabase className="text-blue-500" size={20} />,
      title: "Data Architecture",
      desc: "Structuring clean databases, writing custom SQL views, and optimizing tables."
    },
    {
      icon: <FaRocket className="text-pink-500" size={20} />,
      title: "Modern OWL UI",
      desc: "Crafting beautiful reactive single page interfaces using OWL and React."
    },
    {
      icon: <FaUsers className="text-purple-500" size={20} />,
      title: "Team Player",
      desc: "Partnering with managers, developers, and QA to deliver clean software on time."
    }
  ];

  const funFacts = [
    { icon: <FaCoffee className="text-amber-500" size={22} />, label: "Coffee Brewed", value: "850+ Cups" },
    { icon: <FaTerminal className="text-green-500" size={22} />, label: "Lines of Code", value: "60k+" },
    { icon: <FaBug className="text-red-500" size={22} />, label: "Bugs Squashed", value: "1,200+" },
    { icon: <FaCodeBranch className="text-blue-500" size={22} />, label: "Git Commits", value: "1,800+" }
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-gray-950">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-16 h-1 bg-yellow-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* Narrative & Visual Stack */}
        <div className="flex flex-col lg:flex-row justify-center items-center gap-16 max-w-6xl mx-auto">
          {/* Left Side: Photo Panel */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 flex justify-center"
          >
            <div className="relative w-72 h-72 sm:w-96 sm:h-96">
              <div className="absolute -top-4 -left-4 w-full h-full border-4 border-yellow-500/20 rounded-3xl -z-10"></div>
              <div className="w-full h-full rounded-3xl overflow-hidden shadow-2xl border border-gray-200/25 dark:border-gray-800/25">
                <img
                  src="https://img.freepik.com/free-vector/it-specialists-upgrading-operating-system-illustration_1262-18941.jpg"
                  alt="Mit working on software development"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-yellow-500 text-black font-extrabold p-5 rounded-2xl shadow-xl flex flex-col items-center">
                <span className="text-2xl">2+</span>
                <span className="text-xs uppercase tracking-wider text-black/80 mt-1 font-bold">Years Experience</span>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Philosophy & Strengths */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 text-center lg:text-left"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Designing efficient ERP solutions & user interfaces
            </h3>
            
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              Hello! I'm <b>Mit Bhavsar</b>, an Odoo Developer with hands-on experience customizing and developing modules across Sales, Inventory, CRM, Purchase, Manufacturing, Accounting, and eCommerce on Odoo 17, 18, and 19.
            </p>
            
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
              Proficient in Python, XML, JavaScript, Odoo ORM, and QWeb templating, with a proven track record of building custom modules, third-party API integrations, and complete ERP solutions end-to-end. I graduated with a B.Tech in IT (SPI: 7.32) from Sankalchand Patel College of Engineering.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left mb-8">
              {highlights.map((h, i) => (
                <div key={i} className="flex gap-4">
                  <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl h-11 w-11 flex-shrink-0 flex items-center justify-center border border-gray-150/10">
                    {h.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white text-sm">{h.title}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-450 mt-1">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center lg:justify-start">
              <ScrollLink
                to="contact"
                smooth={true}
                duration={500}
                offset={-70}
                className="inline-flex items-center justify-center border-2 border-yellow-500 text-gray-900 dark:text-white hover:bg-yellow-500 hover:text-black dark:hover:text-black font-bold py-2.5 px-6 rounded-xl transition cursor-pointer shadow-sm"
              >
                Get In Touch
              </ScrollLink>
            </div>
          </motion.div>
        </div>

        {/* Fun Facts Grid Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto mt-24 pt-12 border-t border-gray-200/50 dark:border-gray-800/50"
        >
          <h4 className="text-center text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-8">
            Developer Statistics
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {funFacts.map((fact, index) => (
              <div
                key={index}
                className="p-6 bg-gray-50 dark:bg-gray-900/50 border border-gray-200/30 dark:border-gray-800/30 rounded-2xl text-center shadow-sm flex flex-col items-center justify-center group hover:border-yellow-500/30 transition-all duration-300"
              >
                <div className="mb-3 p-3 bg-white dark:bg-gray-800 rounded-full shadow-sm flex items-center justify-center group-hover:scale-110 transition duration-300">
                  {fact.icon}
                </div>
                <p className="text-2xl font-black text-gray-900 dark:text-white">{fact.value}</p>
                <p className="text-xs text-gray-500 dark:text-gray-405 font-bold uppercase mt-1">{fact.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
