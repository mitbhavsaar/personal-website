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
              <p className="text-lg text-yellow-600 dark:text-yellow-400 font-semibold mt-1 print:text-yellow-650">
                Odoo ERP Developer & Full-Stack Engineer
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-gray-600 dark:text-gray-400 print:text-black print:grid-cols-2">
              <span className="flex items-center gap-2">
                <FaEnvelope className="text-yellow-500 print:text-black" />
                mitbhavsar84@gmail.com
              </span>
              <span className="flex items-center gap-2">
                <FaPhone className="text-yellow-500 print:text-black" />
                +91 7874221860
              </span>
              <span className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-yellow-500 print:text-black" />
                Gujarat, India
              </span>
              <span className="flex items-center gap-2">
                <FaLinkedin className="text-yellow-500 print:text-black" />
                linkedin.com/in/mit-bhavsar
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
                  Enthusiastic Odoo Developer with solid experience building modular ERP solutions. Proficient in customizing default models, writing OWL interfaces, managing migrations, and generating reports.
                </p>
              </div>

              {/* Skills */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white uppercase tracking-wider border-l-4 border-yellow-500 pl-3 mb-4 print:text-black">
                  Technical Skills
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest print:text-black">Backend</h4>
                    <p className="text-sm text-gray-700 dark:text-gray-300 print:text-black mt-1">Python, Odoo API, PostgreSQL, Node.js, Express.js</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest print:text-black">Frontend</h4>
                    <p className="text-sm text-gray-700 dark:text-gray-300 print:text-black mt-1">JavaScript (ES6), OWL, XML (QWeb), React, Tailwind, Bootstrap</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest print:text-black">Tools</h4>
                    <p className="text-sm text-gray-700 dark:text-gray-300 print:text-black mt-1">Git, GitHub, Docker, Postman, Linux OS</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right main panel */}
            <div className="md:col-span-2 space-y-8">
              {/* Experience */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white uppercase tracking-wider border-l-4 border-yellow-500 pl-3 mb-4 print:text-black">
                  Experience
                </h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between font-bold text-gray-900 dark:text-white print:text-black">
                      <span>Odoo Developer</span>
                      <span className="text-sm text-yellow-600 dark:text-yellow-400 print:text-black">2024 - Present</span>
                    </div>
                    <div className="text-sm font-semibold text-gray-500 dark:text-gray-400 print:text-black">Acespritech Solutions</div>
                    <ul className="list-disc pl-5 text-sm text-gray-600 dark:text-gray-300 mt-2 space-y-1.5 print:text-black">
                      <li>Designed modular healthcare app Clinic Management with automated PDF health chart rendering.</li>
                      <li>Implemented a voice notes chatter extension in Odoo 18 with custom audio rendering widgets.</li>
                      <li>Built customized analytics reports utilizing PostgreSQL views and custom OWL dashboards.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex justify-between font-bold text-gray-900 dark:text-white print:text-black">
                      <span>ERP Developer (Associate)</span>
                      <span className="text-sm text-yellow-600 dark:text-yellow-400 print:text-black">2023 - 2024</span>
                    </div>
                    <div className="text-sm font-semibold text-gray-500 dark:text-gray-400 print:text-black">Acespritech Solutions</div>
                    <ul className="list-disc pl-5 text-sm text-gray-600 dark:text-gray-300 mt-2 space-y-1.5 print:text-black">
                      <li>Developed custom QWeb print slips, delivery reports, and stock transfer print templates.</li>
                      <li>Integrated payment gateway webhooks with Odoo controllers for automated order invoices.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Education */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white uppercase tracking-wider border-l-4 border-yellow-500 pl-3 mb-4 print:text-black">
                  Education
                </h3>
                <div>
                  <div className="flex justify-between font-bold text-gray-900 dark:text-white print:text-black">
                    <span>B.Tech in Computer Engineering</span>
                    <span className="text-sm text-yellow-600 dark:text-yellow-400 print:text-black">2020 - 2024</span>
                  </div>
                  <div className="text-sm font-semibold text-gray-500 dark:text-gray-400 print:text-black">Gujarat Technological University</div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 print:text-black">
                    Focused on Software Engineering, Database Systems, Web Tech, and Object-Oriented Programming.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ResumeSection;
