import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaPython, FaJs, FaReact, FaDatabase, FaGitAlt, FaHtml5, FaCss3Alt, FaServer } from "react-icons/fa";
import { SiOdoo, SiPostgresql, SiMongodb, SiTailwindcss, SiBootstrap, SiDocker, SiPostman, SiLinux } from "react-icons/si";

function Skills() {
  const skillCategories = [
    { id: "all", name: "All Technologies" },
    { id: "odoo", name: "Odoo ERP" },
    { id: "languages", name: "Languages" },
    { id: "web", name: "Web Dev" },
    { id: "tools", name: "Tools & OS" }
  ];

  const skillsList = [
    // Odoo ERP
    { title: "Odoo Customization", category: "odoo", level: "Expert", icon: <SiOdoo className="text-purple-500" size={26} />, color: "hover:border-purple-500/40" },
    { title: "OWL (Odoo Web Library)", category: "odoo", level: "Advanced", icon: <SiOdoo className="text-purple-400" size={26} />, color: "hover:border-purple-400/40" },
    { title: "QWeb Reports (XML)", category: "odoo", level: "Expert", icon: <SiOdoo className="text-indigo-400" size={26} />, color: "hover:border-indigo-400/40" },
    { title: "Odoo Web Controllers", category: "odoo", level: "Advanced", icon: <SiOdoo className="text-violet-500" size={26} />, color: "hover:border-violet-500/40" },
    
    // Languages
    { title: "Python", category: "languages", level: "Expert", icon: <FaPython className="text-blue-500" size={26} />, color: "hover:border-blue-500/40" },
    { title: "JavaScript (ES6+)", category: "languages", level: "Expert", icon: <FaJs className="text-yellow-500" size={26} />, color: "hover:border-yellow-500/40" },
    { title: "SQL / PLpgSQL", category: "languages", level: "Advanced", icon: <FaDatabase className="text-amber-600" size={26} />, color: "hover:border-amber-600/40" },
    { title: "HTML5 & CSS3", category: "languages", level: "Expert", icon: <div className="flex gap-1 text-orange-500"><FaHtml5 size={18} /><FaCss3Alt size={18} /></div>, color: "hover:border-orange-500/40" },

    // Web Frameworks
    { title: "React.js", category: "web", level: "Advanced", icon: <FaReact className="text-cyan-400" size={26} />, color: "hover:border-cyan-400/40" },
    { title: "Tailwind CSS", category: "web", level: "Expert", icon: <SiTailwindcss className="text-sky-400" size={26} />, color: "hover:border-sky-400/40" },
    { title: "Bootstrap", category: "web", level: "Advanced", icon: <SiBootstrap className="text-purple-600" size={26} />, color: "hover:border-purple-600/40" },
    { title: "Node & Express", category: "web", level: "Intermediate", icon: <FaServer className="text-green-500" size={26} />, color: "hover:border-green-500/40" },

    // Databases
    { title: "PostgreSQL", category: "tools", level: "Expert", icon: <SiPostgresql className="text-blue-400" size={26} />, color: "hover:border-blue-400/40" },
    { title: "MongoDB", category: "tools", level: "Intermediate", icon: <SiMongodb className="text-green-600" size={26} />, color: "hover:border-green-600/40" },

    // Tools
    { title: "Git & GitHub", category: "tools", level: "Expert", icon: <FaGitAlt className="text-orange-600" size={26} />, color: "hover:border-orange-600/40" },
    { title: "Docker", category: "tools", level: "Intermediate", icon: <SiDocker className="text-blue-500" size={26} />, color: "hover:border-blue-500/40" },
    { title: "Postman", category: "tools", level: "Advanced", icon: <SiPostman className="text-orange-500" size={26} />, color: "hover:border-orange-500/40" },
    { title: "Linux (Ubuntu)", category: "tools", level: "Advanced", icon: <SiLinux className="text-yellow-600" size={26} />, color: "hover:border-yellow-600/40" }
  ];

  const [activeTab, setActiveTab] = useState("all");

  const filteredSkills = activeTab === "all"
    ? skillsList
    : skillsList.filter(s => s.category === activeTab);

  return (
    <section id="skills" className="py-24 bg-gray-50 dark:bg-gray-950/20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Technical Arsenal
          </h2>
          <div className="w-16 h-1 bg-yellow-500 mx-auto rounded-full"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-xl mx-auto">
            A listing of language proficiencies, ERP developer utilities, frameworks, and system environments.
          </p>
        </motion.div>

        {/* Tab Selectors */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 max-w-xl mx-auto">
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition border ${
                activeTab === cat.id
                  ? "bg-yellow-500 border-yellow-500 text-black shadow-lg"
                  : "bg-white dark:bg-gray-900 border-gray-200/50 dark:border-gray-800/50 text-gray-700 dark:text-gray-300 hover:border-yellow-500/50"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid - No progress bars */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {filteredSkills.map((skill, index) => (
            <motion.div
              layout
              key={skill.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
              whileHover={{ scale: 1.03, y: -4 }}
              className={`relative p-5 bg-white dark:bg-gray-950/50 border border-gray-200/55 dark:border-gray-800/55 rounded-2xl shadow-sm transition-all duration-300 flex flex-col justify-between h-36 ${skill.color} group overflow-hidden`}
            >
              {/* Radial glow background on card hover */}
              <div className="absolute inset-0 bg-radial-glow opacity-0 group-hover:opacity-10 transition-opacity duration-300 -z-10" />

              <div className="flex justify-between items-start">
                <div className="p-2.5 bg-gray-50 dark:bg-gray-900 rounded-xl flex items-center justify-center border border-gray-150/10">
                  {skill.icon}
                </div>
                <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${
                  skill.level === "Expert" 
                    ? "bg-green-105/10 text-green-600 dark:bg-green-950/30 dark:text-green-400"
                    : skill.level === "Advanced"
                    ? "bg-blue-105/10 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400"
                    : "bg-yellow-105/10 text-yellow-600 dark:bg-yellow-950/30 dark:text-yellow-400"
                }`}>
                  {skill.level}
                </span>
              </div>

              <div className="mt-4">
                <h3 className="text-sm font-extrabold text-gray-900 dark:text-white group-hover:text-yellow-500 transition-colors">
                  {skill.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
