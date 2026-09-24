import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaSearch, FaTimes, FaCode, FaChartBar, FaUserCheck, FaTools, FaSitemap } from "react-icons/fa";
import TiltCard from "./TiltCard";

function Projects() {
  const categories = ["All", "Odoo", "Python", "React", "AI", "Full Stack"];

  const projectList = [
    {
      title: "Unimhac ERP Integration",
      category: "Odoo",
      subCategories: ["Odoo", "Python", "Full Stack"],
      description: "Developed three custom Odoo 18 modules (CRM Pre-Screen, JSON Data Importer UI, and Location Manager Scope) to enhance workflow control and data processing across departments.",
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
      technology: "Odoo 18, Python, XML, JSON, PostgreSQL, Access Controls",
      githubUrl: "https://github.com/mitbhavsaar",
      demoUrl: "",
      caseStudy: {
        problem: "Departments required strict workflow controls, automated external JSON invoice processing, and granular location-based POS/Inventory restrictions.",
        solution: "Built a suite of three Odoo 18 modules including a CRM filter wizard, UI-driven JSON staging importer, and role-based location access controls.",
        challenges: "Ensuring location permissions correctly scoped POS sessions and stock pickings without breaking base Odoo security rules.",
        optimizations: "Implemented optimized domain filters and security record rules with automated JSON parsing to eliminate manual data entry.",
        architecture: "Modular Odoo 18 architecture extending CRM leads, account invoices, POS sessions, and stock picking security scopes.",
        results: "Streamlined department lead qualification, automated invoice creation, and secured multi-location inventory operations.",
        features: ["CRM Filter Wizard & Custom Pipeline Stages", "UI-Driven JSON Importer & Staging Models", "Secure Automated Invoice Generation", "Location-Based POS & Inventory Scope Controls"]
      }
    },
    {
      title: "Odoo Boxtal Shipping Integration",
      category: "Odoo",
      subCategories: ["Odoo", "Python", "Full Stack"],
      description: "Developed a complete Boxtal shipping integration module supporting label generation, shipment tracking, and offer retrieval within Odoo Sales and Inventory.",
      imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
      technology: "Odoo 18, Python, REST APIs, XML, Stock Picking, Sales Engine",
      githubUrl: "https://github.com/mitbhavsaar",
      demoUrl: "",
      caseStudy: {
        problem: "Manual logistics and shipping label creation outside of Odoo caused dispatch delays and error-prone tracking numbers.",
        solution: "Integrated Boxtal shipping API directly into Odoo Sales and Stock Picking workflows with company-level settings and automated offer loading.",
        challenges: "Handling real-time API communication, rate limits, and dynamic offer mapping between Boxtal services and Odoo carrier methods.",
        optimizations: "Built background API sync handlers, encrypted credential storage, and automated label wizard generation.",
        architecture: "Odoo Sales and Stock picking extension with custom Boxtal API wrapper, dynamic mapping models, and tracking event hooks.",
        results: "Automated 100% of shipping label generation and real-time shipment tracking directly within Odoo.",
        features: ["Automated Boxtal Label Generation", "Real-Time Shipment Tracking", "Dynamic Offer Retrieval & Mapping", "Company-Level Secured API Credentials"]
      }
    },
    {
      title: "Everest Composites CRM & Product Configurator",
      category: "Odoo",
      subCategories: ["Odoo", "Python", "Full Stack"],
      description: "Enhanced Odoo CRM with pincode-based auto-addressing, an advanced Product Configurator with dynamic pricing/variants, and a spreadsheet cost calculator.",
      imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80",
      technology: "Odoo 18, Python, JavaScript, CRM Configurator, Dynamic Pricing, Spreadsheets",
      githubUrl: "https://github.com/mitbhavsaar",
      demoUrl: "",
      caseStudy: {
        problem: "Complex product variants required dynamic price calculations, file attachments, and multi-contact address mapping during lead qualification.",
        solution: "Created an advanced CRM Product Configurator with variant selection, live attribute updates, Many2One values, file uploads, and spreadsheet cost sync.",
        challenges: "Synchronizing dynamic spreadsheet formulas live with CRM line items and managing complex product variant attributes.",
        optimizations: "Optimized live attribute calculation popups, child-contact address syncing, and automated CRM field updates.",
        architecture: "CRM lead extension combined with custom product configurator popups, dynamic pricing engine, and spreadsheet model sync.",
        results: "Significantly reduced quotation generation time and enabled accurate cost estimation for custom manufacturing orders.",
        features: ["Pincode-Based Auto-Addressing", "Dynamic Product Variant Configurator", "Spreadsheet Cost Calculator Engine", "Live Attribute & File Attachment Sync"]
      }
    },
    {
      title: "cemseal Odoo 19 Migration",
      category: "Odoo",
      subCategories: ["Odoo", "Python"],
      description: "Migrated OCA stock_picking_invoice_link and Dispatch Detail modules from Odoo 14 to Odoo 19 with updated ORM logic, XML views, and dependencies.",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
      technology: "Odoo 19, Odoo 14, Python, XML, Stock ORM, Account ORM, QWeb Reports",
      githubUrl: "https://github.com/mitbhavsaar",
      demoUrl: "",
      caseStudy: {
        problem: "Legacy Odoo 14 custom modules (stock_picking_invoice_link & Dispatch Detail) broke on Odoo 19 due to deprecated ORM methods and view schema changes.",
        solution: "Refactored and rebuilt both modules for Odoo 19 compatibility, updating compute/store fields, view hierarchies, transport detail forms, and payment wizards.",
        challenges: "Resolving inherited view conflicts, deprecated v14 API calls, and substantial workflow differences in Odoo 19 stock and accounting.",
        optimizations: "Rewrote model compute methods with clean @api.depends decorators and modern XML tree/form layouts.",
        architecture: "Updated Odoo 19 module architecture mapping stock pickings to account move lines with custom dispatch detail wizard models.",
        results: "Achieved full system stability and seamless migration to Odoo 19 without data loss or feature breakage.",
        features: ["Odoo 14 to v19 Complete Migration", "Stock Picking to Invoice Linking", "Refactored Dispatch Detail & Shipping Info", "Updated Security Rules & QWeb Header/Footers"]
      }
    },
    {
      title: "Enbatholdings – Meal Plan System",
      category: "Odoo",
      subCategories: ["Odoo", "Python", "OWL", "Full Stack"],
      description: "Developed complete Meal Plan solution featuring subscription overview dashboards, automated route-wise driver delivery sheets, and kitchen chef operations.",
      imageUrl: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=600&q=80",
      technology: "Odoo 18, OWL Framework, Python, Automated Dispatch, Manufacturing Sync",
      githubUrl: "https://github.com/mitbhavsaar",
      demoUrl: "",
      caseStudy: {
        problem: "Meal subscription operations faced difficulty tracking subscriber trends, generating daily driver delivery routes, and coordinating kitchen production.",
        solution: "Built a 3-tier solution comprising a Meal Plan Dashboard, automated Driver Delivery Sheet generator, and Chef Kitchen Production portal.",
        challenges: "Generating dynamic daily delivery routes based on varying subscription schedules and handling bulk kitchen MO confirmations.",
        optimizations: "Designed OWL dashboard widgets with pre-calculated subscription metrics and bulk 'Produce All' batch execution triggers.",
        architecture: "OWL analytics frontend powered by custom subscription, dispatch, and manufacturing order backend models.",
        results: "Streamlined daily kitchen operations, reduced route planning overhead, and provided real-time subscription visibility.",
        features: ["Centralized Meal Plan Dashboard", "Automated Route Delivery Sheets", "Chef Kitchen Portal with Batch Production", "Real-Time Driver Assignment & Status Tracking"]
      }
    },
    {
      title: "Enbatholdings – Recipe Management",
      category: "Odoo",
      subCategories: ["Odoo", "Python", "OWL", "Full Stack"],
      description: "Centralized digital recipe library with interactive OWL analytics dashboard, Recipe Lab multi-stage approval workflow, and seamless Odoo MRP/BOM sync.",
      imageUrl: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80",
      technology: "Odoo 18, OWL Analytics, Python, Odoo MRP/BOM, Culinary Workflows",
      githubUrl: "https://github.com/mitbhavsaar",
      demoUrl: "",
      caseStudy: {
        problem: "Culinary brands lacked standardized recipe management, revision controls, accurate batch cost calculations, and chef training procedures.",
        solution: "Architected a master Digital Recipe Library with OWL analytics, Recipe Lab testing pipeline, and automated Odoo BOM sync.",
        challenges: "Calculating real-time production costs and batch scaling when syncing complex multi-ingredient recipes to Odoo BOMs.",
        optimizations: "Automated BOM line creation and unit cost computation upon recipe approval stage transitions.",
        architecture: "Recipe master data models integrated with OWL analytics dashboard and Odoo Manufacturing (mrp.bom) engine.",
        results: "Standardized culinary operations across multi-brand kitchens and ensured accurate cost tracking for every dish.",
        features: ["Digital Master Recipe Library", "Interactive OWL Analytics Dashboard", "Recipe Lab & Multi-Stage Approval Workflow", "Direct Odoo MRP & BOM Cost Sync"]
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
                key={project.title}
                className="cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <TiltCard
                  className="glass-card rounded-3xl overflow-hidden flex flex-col h-full group border hover:border-yellow-500/30 shadow-lg hover:shadow-2xl"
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
                      <h3 className="text-xl font-bold text-gray-955 dark:text-white group-hover:text-yellow-500 dark:group-hover:text-yellow-400 transition-colors">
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
                      <span className="text-xs font-bold text-accent-light dark:text-yellow-400 group-hover:underline flex items-center gap-1.5 flex-shrink-0">
                        View Case Study &rarr;
                      </span>
                    </div>
                  </div>
                </TiltCard>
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
                      <h4 className="font-extrabold text-sm text-accent-light dark:text-yellow-500 uppercase tracking-widest flex items-center gap-2">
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
