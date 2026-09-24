import React from "react";
import { motion } from "framer-motion";
import { FaBriefcase, FaCalendarAlt, FaCheckCircle } from "react-icons/fa";
import TiltCard from "./TiltCard";

function Experience() {
  const experiences = [
    {
      role: "Jr. Developer",
      company: "Entrivistech Pvt Ltd.",
      duration: "08/2025 – Present | Gandhinagar",
      description:
        "Delivered end-to-end Odoo 17/18/19 module development across multiple client engagements, including ERP integrations, shipping and logistics automation, CRM customization, and legacy module migrations.",
      points: [
        "Unimhac ERP: Developed custom Odoo 18 modules for CRM pre-screening, JSON-based invoice automation, and location-based access control for POS and Inventory.",
        "Boxtal Shipping Integration: Developed Odoo integration for shipping management, including API integration, shipment creation, label generation, tracking, and Sales/Inventory workflows.",
        "Everest Composites: Enhanced Odoo CRM with additional contacts and automated address mapping; developed a product configurator with dynamic pricing, variants, file uploads, and cost calculation.",
        "Enbatholdings: Developed Meal Plan and Recipe Management solutions with OWL dashboards, Recipe Lab workflows, chef operations, delivery management, and Odoo MRP/BOM integration."
      ],
      tech: ["Odoo 17/18/19", "Python", "OWL (Odoo Web Library)", "XML (QWeb)", "REST APIs", "PostgreSQL", "Git"]
    },
    {
      role: "Trainee",
      company: "Acespritech Solutions Pvt Ltd",
      duration: "12/2024 – 07/2025 | Gandhinagar",
      description:
        "Worked on custom Odoo ERP development for an aviation client and contributed to core Odoo module customizations and backend business logic.",
      points: [
        "Worked on a custom Odoo project for an aviation client covering aircraft, components, maintenance tracking, and technical logs.",
        "Developed custom modules using Python, XML, and QWeb; contributed to model design, form views, and QWeb report generation.",
        "Gained hands-on exposure to Odoo's built-in Sales, Purchase, Inventory, Manufacturing, Accounting, and eCommerce modules.",
        "Contributed to 5–6 in-house projects using JavaScript for backend development and business logic implementation."
      ],
      tech: ["Odoo 17/18", "Python", "Odoo ORM", "XML (QWeb)", "JavaScript", "PostgreSQL", "Report Customization"]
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
              <TiltCard className="glass-card p-6 sm:p-8 rounded-2xl relative shadow-lg">
                {/* Meta details */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <span className="text-accent-light dark:text-yellow-400 font-semibold text-lg">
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
                      className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300 text-xs font-semibold px-2.5 py-1 rounded-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
