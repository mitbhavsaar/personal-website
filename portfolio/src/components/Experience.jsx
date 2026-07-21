import React from "react";
import { motion } from "framer-motion";
import { FaBriefcase, FaCalendarAlt, FaCheckCircle } from "react-icons/fa";

function Experience() {
  const experiences = [
    {
      role: "Odoo Developer",
      company: "Acespritech Solutions",
      duration: "2024 - Present",
      description:
        "Developing and customizing custom ERP modules for Odoo v17 & v18 (Enterprise and Community versions) to automate business logic and scale operations.",
      points: [
        "Architected custom Odoo apps including Clinic Management, smart POS dashboards, and speech-enabled eCommerce modules.",
        "Programmed complex business workflows in Python, inheriting base Odoo models like Sale, Purchase, Stock, and Account.",
        "Built responsive frontend widgets and dashboards using OWL (Odoo Web Library), JavaScript, and XML (QWeb).",
        "Optimized PostgreSQL database performance through structured indexing and query tuning."
      ],
      tech: ["Odoo 17/18", "Python", "OWL (Odoo Web Library)", "JavaScript", "PostgreSQL", "XML (QWeb)", "Git"]
    },
    {
      role: "ERP & Python Developer (Associate)",
      company: "Acespritech Solutions",
      duration: "2023 - 2024",
      description:
        "Assisted in development of ERP extensions, focusing on backend business logic, API integrations, and custom QWeb PDF report creation.",
      points: [
        "Created client-ready customized PDF invoices, sales slips, and barcode layouts using Odoo's report engine.",
        "Integrated external APIs (Google Sheets, payment gateways, shipping providers) with Odoo backend controllers.",
        "Collaborated with QA engineers to debug system integration workflows and write unit tests."
      ],
      tech: ["Odoo v16/17", "Python", "PostgreSQL", "Report Customization", "Rest API", "Linux"]
    }
  ];

  return (
    <section id="experience" className="py-24 bg-gray-50 dark:bg-gray-950/20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Professional Experience
          </h2>
          <div className="w-16 h-1 bg-yellow-500 mx-auto rounded-full"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            A track record of designing, implementing, and shipping high-value Odoo ERP customizations and web solutions.
          </p>
        </motion.div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto pl-6 border-l-2 border-yellow-500/30">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.2 }}
              className="relative mb-16 last:mb-0 pl-8"
            >
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-12 top-1.5 bg-yellow-500 text-white p-2 rounded-full shadow-lg z-10">
                <FaBriefcase size={14} />
              </div>

              {/* Experience Card */}
              <div className="glass-card p-6 sm:p-8 rounded-2xl relative">
                {/* Meta details */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <span className="text-yellow-600 dark:text-yellow-400 font-semibold text-lg">
                      {exp.company}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 font-medium text-sm bg-gray-100 dark:bg-gray-800 py-1 px-3 rounded-full self-start">
                    <FaCalendarAlt size={12} />
                    {exp.duration}
                  </div>
                </div>

                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  {exp.description}
                </p>

                {/* Achievements List */}
                <ul className="space-y-3 mb-6">
                  {exp.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-600 dark:text-gray-400 text-sm">
                      <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" size={14} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies Grid */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-200/50 dark:border-gray-800/50">
                  {exp.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="bg-gray-100 dark:bg-gray-800 text-gray-855 dark:text-gray-300 text-xs font-semibold px-2.5 py-1 rounded-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
