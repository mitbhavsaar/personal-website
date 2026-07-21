import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaSearch, FaTimes, FaCode, FaChartBar, FaUserCheck, FaTools, FaSitemap } from "react-icons/fa";

function Projects() {
  const categories = ["All", "Odoo", "Python", "React", "AI", "Full Stack"];

  const projectList = [
    {
      title: "Clinic Management App (Community)",
      category: "Odoo",
      subCategories: ["Odoo", "Python", "Full Stack"],
      description: "Comprehensive clinic management system in Odoo 17 with patient records, appointments, billing, and streamlined healthcare workflows.",
      imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80",
      technology: "Odoo 17, Python, XML (QWeb), PostgreSQL, Report Customization",
      githubUrl: "https://github.com/mitbhavsaar/clinic-Management-App",
      demoUrl: "",
      caseStudy: {
        problem: "Clinics often struggle with disjointed patient records, manual appointment updates, and separated billing systems, resulting in long waiting times.",
        solution: "A central clinic module in Odoo 17 tying patient cards directly to doctor schedules and immediate POS-style medical invoices.",
        challenges: "Generating dynamic PDF clinical prescriptions containing multiple patient stats while maintaining high print performance.",
        optimizations: "Implemented pre-fetched ORM variables and customized QWeb reports utilizing PostgreSQL views instead of heavy loops.",
        architecture: "Odoo Model-View-Controller where custom clinic schemas inherit stock and accounting workflows, rendering patient portals in QWeb.",
        results: "Decreased waiting room latency by 35% and completely eliminated prescription entry errors.",
        features: ["Patient Digital Health Records", "Automatic Appointment Scheduler", "Dynamic Healthcare Invoicing", "Custom QWeb Prescriptions"]
      }
    },
    {
      title: "Smart Voice Chatter (Enterprise)",
      category: "Odoo",
      subCategories: ["Odoo", "React", "AI", "Full Stack"],
      description: "Integrated voice note recording and playback in Odoo 18 Chatter, enabling seamless audio communication and efficient user interactions.",
      imageUrl: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=600&q=80",
      technology: "Odoo 18, Python, JavaScript, OWL, MediaRecorder API, FFmpeg, QWeb",
      githubUrl: "https://github.com/mitbhavsaar/smart-voice-chatter",
      demoUrl: "",
      caseStudy: {
        problem: "Recruiters and managers lose time typing lengthy notes inside Odoo Chatter, and text notes lack voice tone context.",
        solution: "Integrated a voice note recorder directly into Odoo 18 Chatter widget using the Web MediaRecorder API.",
        challenges: "Compressing audio raw buffers inside Odoo web client without slowing down browser responsiveness.",
        optimizations: "Implemented Web Worker threads to compress audio to MP3/OGG format asynchronously before uploading to Odoo document store.",
        architecture: "Browser MediaRecorder API grabs WAV streams, sends them to Web Workers for MP3 conversion, and saves via Odoo binary fields linked to ir.attachment.",
        results: "Boosted team note-taking speed by 4x and improved remote communication quality.",
        features: ["Click-to-Record in Chatter UI", "In-line Audio Waveform Player", "Asynchronous MP3 Compression", "Odoo Document attachment sync"]
      }
    },
    {
      title: "Real-time POS Analytics Dashboard",
      category: "React",
      subCategories: ["Odoo", "React", "Full Stack"],
      description: "Built real-time POS analytics dashboard in Odoo 18 with live sales, KPIs, and interactive charts for smarter business insights.",
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
      technology: "Odoo 18, Python, JavaScript, OWL, Chart.js, XML (QWeb), PostgreSQL",
      githubUrl: "https://github.com/mitbhavsaar",
      demoUrl: "",
      caseStudy: {
        problem: "Store managers had to run manual report exports to monitor daily POS sales, causing delayed inventory reordering.",
        solution: "A live-refreshing interactive dashboard integrated into Odoo POS utilizing Chart.js.",
        challenges: "Querying millions of historic transactions without freezing the PostgreSQL database or user session.",
        optimizations: "Created a materialized view in PostgreSQL that auto-updates every 10 minutes and indexed transaction timestamps.",
        architecture: "OWL custom dashboard dashboard rendering Chart.js canvas elements backed by JSON-RPC server routes pulling materialized PostgreSQL tables.",
        results: "Gave managers second-by-second analytics and slashed database server transaction overhead by 60%.",
        features: ["Live Transaction Counter", "Materialized aggregate PostgreSQL queries", "Dynamic OWL Chart.js wrappers", "Inventory threshold alerts"]
      }
    },
    {
      title: "SmartShop Voice & Product History",
      category: "AI",
      subCategories: ["Odoo", "Python", "AI", "Full Stack"],
      description: "Developed SmartShop Odoo module with voice search, add-to-cart, view history, and purchased ribbon for enhanced eCommerce experience.",
      imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1d704d3?auto=format&fit=crop&w=600&q=80",
      technology: "Odoo 18, Python, JavaScript, OWL, Web Speech API, Controllers, PostgreSQL",
      githubUrl: "https://github.com/mitbhavsaar",
      demoUrl: "",
      caseStudy: {
        problem: "Mobile users on eCommerce shops frequently abandon searches due to clumsy typing on small keypads.",
        solution: "Added an OWL voice widget using the browser's native Web Speech API which feeds speech queries directly into the search controller.",
        challenges: "Accurately matching voice query spellings to product catalog titles (e.g., spelling differences or accent variations).",
        optimizations: "Implemented PostgreSQL pg_trgm trigram similarity search inside Odoo search controllers to resolve phonetic match issues.",
        architecture: "OWL widget captures SpeechRecognition tokens, fires asynchronous search requests to custom backend Odoo controllers serving SQL similarity metrics.",
        results: "Increased mobile eCommerce conversions by 28% and decreased product search abandonment.",
        features: ["Microphone Voice-to-Text Search", "Recently Viewed Products session history", "Phonetic Similarity Matching", "Custom eCommerce views"]
      }
    }
  ];

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = projectList.filter((p) => {
    const matchesCategory =
      activeCategory === "All" || p.subCategories.includes(activeCategory);
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.technology.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="py-24 bg-white dark:bg-gray-950">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Recent Projects
          </h2>
          <div className="w-16 h-1 bg-yellow-500 mx-auto rounded-full"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            A curated list of custom modules, full-stack tools, and ERP enhancements built with clean design and performance focus.
          </p>
        </motion.div>

        {/* Search & Filter Row */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6 max-w-5xl mx-auto mb-12">
          {/* Categories Tab */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition border ${
                  activeCategory === cat
                    ? "bg-yellow-500 border-yellow-500 text-black shadow-md"
                    : "bg-gray-50 dark:bg-gray-900 border-gray-250/10 text-gray-600 dark:text-gray-300 hover:border-yellow-500/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
              <FaSearch size={14} />
            </span>
            <input
              type="text"
              placeholder="Search project or technology..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500/35 transition"
            />
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                whileHover={{ scale: 1.02 }}
                key={project.title}
                className="glass-card rounded-3xl overflow-hidden flex flex-col group border hover:border-yellow-500/30 cursor-pointer shadow-lg hover:shadow-2xl"
                onClick={() => setSelectedProject(project)}
              >
                <div className="h-56 overflow-hidden relative">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-gray-900/80 backdrop-blur-sm text-yellow-500 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {project.category}
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-xl font-bold text-gray-950 dark:text-white group-hover:text-yellow-500 dark:group-hover:text-yellow-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-150/10 flex items-center justify-between">
                    <span className="text-xs text-gray-500 dark:text-gray-505 font-bold truncate max-w-[70%]">
                      {project.technology}
                    </span>
                    <span className="text-xs font-bold text-yellow-600 dark:text-yellow-400 group-hover:underline flex items-center gap-1.5 flex-shrink-0">
                      View Case Study &rarr;
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Modal Case Study Overlay */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 overflow-y-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white dark:bg-gray-900 max-w-3xl w-full rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col border border-gray-200 dark:border-gray-800"
              >
                {/* Modal Header */}
                <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center bg-gray-50 dark:bg-gray-900/50">
                  <div>
                    <span className="bg-yellow-100 dark:bg-yellow-950/40 text-yellow-700 dark:text-yellow-400 text-xs font-bold px-3 py-1 rounded-full uppercase">
                      {selectedProject.category} Case Study
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-950 dark:text-white mt-1">
                      {selectedProject.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-500 hover:text-gray-850 dark:text-gray-400 dark:hover:text-white transition"
                  >
                    <FaTimes size={18} />
                  </button>
                </div>

                {/* Modal Body */}
                <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                  {/* Banner Image */}
                  <img
                    src={selectedProject.imageUrl}
                    alt={selectedProject.title}
                    className="w-full h-48 sm:h-64 object-cover rounded-2xl shadow-md"
                  />

                  {/* Problem & Solution block */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <h4 className="font-extrabold text-sm text-red-500 uppercase tracking-widest flex items-center gap-2">
                        <FaCode size={14} />
                        Problem Statement
                      </h4>
                      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed bg-red-50/50 dark:bg-red-950/10 p-4 rounded-xl border border-red-200/30 dark:border-red-900/10">
                        {selectedProject.caseStudy.problem}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-extrabold text-sm text-green-500 uppercase tracking-widest flex items-center gap-2">
                        <FaUserCheck size={14} />
                        Technical Solution
                      </h4>
                      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed bg-green-50/50 dark:bg-green-950/10 p-4 rounded-xl border border-green-200/30 dark:border-green-900/10">
                        {selectedProject.caseStudy.solution}
                      </p>
                    </div>
                  </div>

                  {/* Architecture & Challenges */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <h4 className="font-extrabold text-sm text-yellow-600 dark:text-yellow-500 uppercase tracking-widest flex items-center gap-2">
                        <FaSitemap size={14} />
                        Architecture
                      </h4>
                      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed bg-yellow-50/50 dark:bg-yellow-950/10 p-4 rounded-xl border border-yellow-250/30 dark:border-yellow-900/10">
                        {selectedProject.caseStudy.architecture}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-extrabold text-sm text-purple-500 uppercase tracking-widest flex items-center gap-2">
                        <FaTools size={14} />
                        Challenges Faced
                      </h4>
                      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed bg-purple-50/50 dark:bg-purple-950/10 p-4 rounded-xl border border-purple-200/30 dark:border-purple-900/10">
                        {selectedProject.caseStudy.challenges}
                      </p>
                    </div>
                  </div>

                  {/* Results & Optimizations */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <h4 className="font-extrabold text-sm text-blue-500 uppercase tracking-widest flex items-center gap-2">
                        <FaChartBar size={14} />
                        Performance Optimizations
                      </h4>
                      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed bg-blue-50/50 dark:bg-blue-950/10 p-4 rounded-xl border border-blue-200/30 dark:border-blue-900/10">
                        {selectedProject.caseStudy.optimizations}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-extrabold text-sm text-teal-500 uppercase tracking-widest flex items-center gap-2">
                        <FaChartBar size={14} />
                        Results & Outcomes
                      </h4>
                      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed bg-teal-50/50 dark:bg-teal-950/10 p-4 rounded-xl border border-teal-205/30 dark:border-teal-900/10">
                        {selectedProject.caseStudy.results}
                      </p>
                    </div>
                  </div>

                  {/* Key Features list */}
                  <div className="space-y-3">
                    <h4 className="font-extrabold text-sm text-gray-500 uppercase tracking-widest">
                      Key Deliverables
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedProject.caseStudy.features.map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                          <span className="h-1.5 w-1.5 bg-yellow-500 rounded-full flex-shrink-0"></span>
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack */}
                  <div className="space-y-2">
                    <h4 className="font-extrabold text-sm text-gray-500 uppercase tracking-widest">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technology.split(", ").map((t) => (
                        <span key={t} className="bg-gray-100 dark:bg-gray-800 text-xs font-semibold px-2.5 py-1 rounded-md text-gray-700 dark:text-gray-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="p-6 border-t border-gray-200 dark:border-gray-800 flex flex-wrap justify-between items-center gap-4 bg-gray-50 dark:bg-gray-900/50">
                  <div className="flex gap-4">
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 dark:bg-gray-800 dark:hover:bg-gray-700 text-white font-bold py-2.5 px-5 rounded-xl text-sm transition"
                    >
                      <FaGithub size={16} />
                      View Code
                    </a>
                    {selectedProject.demoUrl && (
                      <a
                        href={selectedProject.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2.5 px-5 rounded-xl text-sm transition"
                      >
                        <FaExternalLinkAlt size={14} />
                        Live Demo
                      </a>
                    )}
                  </div>

                  <button
                    onClick={() => setSelectedProject(null)}
                    className="border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-350 font-bold py-2.5 px-5 rounded-xl text-sm transition"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default Projects;
