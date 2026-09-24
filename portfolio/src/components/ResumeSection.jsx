import React from "react";
import { motion } from "framer-motion";
import { FaDownload, FaPrint, FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub } from "react-icons/fa";
import pdfFile from "./Pdf/MIT_BHAVSAR_Resume.pdf";

function ResumeSection() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume-section" className="py-20 bg-gray-50 dark:bg-gray-950/20 print:p-0 print:bg-white print:text-black">
      <div className="container mx-auto px-6 print:px-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 print:hidden"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Curriculum Vitae
          </h2>
          <div className="w-16 h-1 bg-yellow-500 mx-auto rounded-full"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-xl mx-auto">
            Review my professional profile online, download the raw PDF copy, or print a clean paper version.
          </p>

          <div className="flex justify-center gap-4 mt-8">
            <a
              href={pdfFile}
              download="Mit_Bhavsar_Resume.pdf"
              className="inline-flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2.5 px-5 rounded-xl shadow-md hover:shadow-lg transition"
            >
              <FaDownload size={14} />
              Download PDF
            </a>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-800 dark:text-white font-semibold py-2.5 px-5 rounded-xl shadow-sm transition"
            >
              <FaPrint size={14} />
              Print CV
            </button>
          </div>
        </motion.div>

        {/* Paper Sheet Preview */}
        <div className="max-w-4xl mx-auto bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-150 shadow-2xl rounded-3xl p-8 sm:p-12 border border-gray-200/50 dark:border-gray-800/50 print:shadow-none print:border-none print:bg-white print:text-black print:p-0">
          
          {/* Header */}
          <div className="border-b-2 border-yellow-500/30 pb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white print:text-black">
                Mit Bhavsar
              </h1>
              <p className="text-lg text-accent-light dark:text-yellow-400 font-semibold mt-1 print:text-accent-light">
                Odoo Developer
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-gray-600 dark:text-gray-400 print:text-black print:grid-cols-2">
              <span className="flex items-center gap-2">
                <FaEnvelope className="text-yellow-500 print:text-black" />
                mitbhavsaar@gmail.com
              </span>
              <span className="flex items-center gap-2">
                <FaPhone className="text-yellow-500 print:text-black" />
                7874221860
              </span>
              <span className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-yellow-500 print:text-black" />
                Gandhinagar, Gujarat
              </span>
              <span className="flex items-center gap-2">
                <FaLinkedin className="text-yellow-500 print:text-black" />
                Mit Bhavsar
              </span>
            </div>
          </div>

          {/* Grid Content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            {/* Left Sidebar */}
            <div className="md:col-span-1 space-y-8">
              {/* Profile Summary */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white uppercase tracking-wider border-l-4 border-yellow-500 pl-3 mb-4 print:text-black">
                  Profile
                </h3>
                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300 print:text-black">
                  Odoo Developer with hands-on experience customizing and developing modules across Sales, Inventory, CRM, Purchase, Manufacturing, Accounting, and eCommerce on Odoo 17, 18, and 19. Proficient in Python, XML, JavaScript, Odoo ORM, and QWeb templating, with a track record of building custom modules, third-party API integrations, and complete ERP solutions end to end. Currently focused on backend architecture and full-stack Odoo development.
                </p>
              </div>

              {/* Skills */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white uppercase tracking-wider border-l-4 border-yellow-500 pl-3 mb-4 print:text-black">
                  Skills
                </h3>
                <div className="space-y-3 text-sm text-gray-700 dark:text-gray-300 print:text-black">
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest print:text-black">Programming Languages</h4>
                    <p className="mt-0.5">Python, JavaScript</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest print:text-black">Odoo Development</h4>
                    <p className="mt-0.5">ORM, QWeb, XML, Python</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest print:text-black">Web Technologies</h4>
                    <p className="mt-0.5">HTML, CSS, XML</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest print:text-black">Database</h4>
                    <p className="mt-0.5">Postgres</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest print:text-black">Odoo Versions</h4>
                    <p className="mt-0.5">17, 18, 19</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest print:text-black">Tools</h4>
                    <p className="mt-0.5">Postman, VS Code, GitHub</p>
                  </div>
                </div>
              </div>

              {/* Languages */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white uppercase tracking-wider border-l-4 border-yellow-500 pl-3 mb-4 print:text-black">
                  Languages
                </h3>
                <p className="text-sm text-gray-700 dark:text-gray-300 print:text-black">
                  English, Hindi, Gujarati
                </p>
              </div>
            </div>

            {/* Right main panel */}
            <div className="md:col-span-2 space-y-8">
              {/* Education */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white uppercase tracking-wider border-l-4 border-yellow-500 pl-3 mb-4 print:text-black">
                  Education
                </h3>
                <div>
                  <div className="flex justify-between font-bold text-gray-900 dark:text-white print:text-black">
                    <span>B.Tech in Information Technology</span>
                    <span className="text-sm text-accent-light dark:text-yellow-400 print:text-black">2020 – 2024</span>
                  </div>
                  <div className="text-sm font-semibold text-gray-500 dark:text-gray-400 print:text-black">
                    Sankalchand Patel College of Engineering | Visnagar, Gujarat
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 print:text-black font-semibold">
                    SPI: 7.32
                  </p>
                </div>
              </div>

              {/* Professional Experience */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white uppercase tracking-wider border-l-4 border-yellow-500 pl-3 mb-4 print:text-black">
                  Professional Experience
                </h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between font-bold text-gray-900 dark:text-white print:text-black">
                      <span>Jr. Developer</span>
                      <span className="text-sm text-accent-light dark:text-yellow-400 print:text-black">08/2025 – Present</span>
                    </div>
                    <div className="text-sm font-semibold text-gray-500 dark:text-gray-400 print:text-black">
                      Entrivistech Pvt Ltd. | Gandhinagar
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 print:text-black leading-relaxed">
                      Delivered end-to-end Odoo 17/18/19 module development across multiple client engagements, including ERP integrations, shipping and logistics automation, CRM customization, and legacy module migrations.
                    </p>
                    <ul className="list-disc pl-5 text-sm text-gray-600 dark:text-gray-300 mt-2 space-y-1.5 print:text-black">
                      <li><b>Unimhac ERP:</b> Developed custom Odoo 18 modules for CRM pre-screening, JSON-based invoice automation, and location-based access control for POS and Inventory.</li>
                      <li><b>Boxtal Shipping Integration:</b> Developed Odoo integration for shipping management, including API integration, shipment creation, label generation, tracking, and Sales/Inventory workflows.</li>
                      <li><b>Everest Composites:</b> Enhanced Odoo CRM with additional contacts and automated address mapping; developed a product configurator with dynamic pricing, variants, file uploads, and cost calculation.</li>
                      <li><b>Enbatholdings:</b> Developed Meal Plan and Recipe Management solutions with OWL dashboards, Recipe Lab workflows, chef operations, delivery management, and Odoo MRP/BOM integration.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex justify-between font-bold text-gray-900 dark:text-white print:text-black">
                      <span>Trainee</span>
                      <span className="text-sm text-accent-light dark:text-yellow-400 print:text-black">12/2024 – 07/2025</span>
                    </div>
                    <div className="text-sm font-semibold text-gray-500 dark:text-gray-400 print:text-black">
                      Acespritech Solutions Pvt Ltd | Gandhinagar
                    </div>
                    <ul className="list-disc pl-5 text-sm text-gray-600 dark:text-gray-300 mt-2 space-y-1.5 print:text-black">
                      <li>Worked on a custom Odoo project for an aviation client covering aircraft, components, maintenance tracking, and technical logs.</li>
                      <li>Developed custom modules using Python, XML, and QWeb; contributed to model design, form views, and report generation.</li>
                      <li>Gained hands-on exposure to Odoo's built-in Sales, Purchase, Inventory, Manufacturing, Accounting, and eCommerce modules.</li>
                      <li>Contributed to 5–6 in-house projects using JavaScript for backend development and business logic implementation.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Projects Summary */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white uppercase tracking-wider border-l-4 border-yellow-500 pl-3 mb-4 print:text-black">
                  Key Projects
                </h3>
                <div className="space-y-4 text-sm text-gray-600 dark:text-gray-300 print:text-black">
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white print:text-black">Unimhac ERP Integration</h4>
                    <p className="text-xs text-gray-500 print:text-black">Odoo 18 Modules: CRM Pre-Screen wizard, JSON Data Importer UI & location-based POS/Inventory scope permissions.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white print:text-black">Odoo Boxtal Integration</h4>
                    <p className="text-xs text-gray-500 print:text-black">Shipping management module with API credentials, automated label creation, tracking updates & stock picking wizards.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white print:text-black">Everest Composites Pvt LTD</h4>
                    <p className="text-xs text-gray-500 print:text-black">Advanced CRM Product Configurator, pincode auto-addressing, spreadsheet cost calculator & CRM line syncing.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white print:text-black">cemseal</h4>
                    <p className="text-xs text-gray-500 print:text-black">Migrated OCA stock_picking_invoice_link & Dispatch Detail modules from Odoo 14 to Odoo 19 with ORM & UI compatibility.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white print:text-black">Enbatholdings – Meal Plan & Recipe Management</h4>
                    <p className="text-xs text-gray-500 print:text-black">OWL analytics dashboards, Recipe Lab multi-stage approval, driver delivery sheets, chef kitchen view & Odoo MRP/BOM sync.</p>
                  </div>
                </div>
              </div>

              {/* Declaration */}
              <div className="pt-4 border-t border-gray-200 dark:border-gray-800 print:border-gray-300">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-2 print:text-black">
                  Declaration
                </h3>
                <p className="text-xs italic text-gray-600 dark:text-gray-400 print:text-black">
                  I hereby declare that the information provided above is true and correct to the best of my knowledge and belief.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ResumeSection;
