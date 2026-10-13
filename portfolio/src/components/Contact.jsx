import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaEnvelope, FaWhatsapp, FaLinkedin, FaGithub, FaClock, FaCheckCircle, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setFormData({ name: "", email: "", message: "" });
        setStatus({ type: "success", message: data.message || "Your message was sent successfully!" });
      } else {
        setStatus({ type: "error", message: data.error || "Failed to send message." });
      }
    } catch (err) {
      setStatus({ type: "error", message: "Server error. Please try again later." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Get In Touch
          </h2>
          <div className="w-16 h-1 bg-yellow-500 mx-auto rounded-full"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-xl mx-auto">
            Have an Odoo project or full-stack opportunity? Send a message and let's build something great.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row justify-center gap-12 max-w-5xl mx-auto">
          {/* Left panel: Work Status & Quick Links */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-5/12 space-y-6"
          >
            {/* Status card */}
            <div className="p-6 bg-white dark:bg-gray-900 border border-gray-250/20 dark:border-gray-800/25 rounded-3xl shadow-sm">
              <div className="flex items-center gap-3 text-green-500 font-bold mb-3">
                <span className="relative flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-green-500"></span>
                </span>
                Available for Roles
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Let's discuss your next project
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                Currently open to Odoo Developer positions, Python consulting, remote opportunities, and freelance ERP integrations.
              </p>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 bg-white dark:bg-gray-900 border border-gray-250/20 dark:border-gray-800/25 rounded-3xl shadow-sm flex items-center gap-3">
                <FaClock className="text-yellow-500" size={20} />
                <div>
                  <h4 className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider">Response Time</h4>
                  <p className="text-sm font-bold text-gray-850 dark:text-gray-200 mt-0.5">Under 2 hours</p>
                </div>
              </div>

              <div className="p-5 bg-white dark:bg-gray-900 border border-gray-250/20 dark:border-gray-800/25 rounded-3xl shadow-sm flex items-center gap-3">
                <FaMapMarkerAlt className="text-blue-500" size={20} />
                <div>
                  <h4 className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider">Location</h4>
                  <p className="text-sm font-bold text-gray-850 dark:text-gray-200 mt-0.5">Gandhinagar, Gujarat</p>
                </div>
              </div>
            </div>

            {/* Social channels */}
            <div className="p-6 bg-white dark:bg-gray-900 border border-gray-250/20 dark:border-gray-800/25 rounded-3xl shadow-sm space-y-4">
              <h4 className="font-bold text-xs text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                Direct Channels
              </h4>
              <div className="space-y-3">
                <a
                  href="mailto:mitbhavsaar@gmail.com"
                  className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 hover:text-yellow-500 dark:hover:text-yellow-400 transition font-medium"
                >
                  <FaEnvelope className="text-yellow-500" size={16} />
                  mitbhavsaar@gmail.com
                </a>
                <a
                  href="https://wa.me/7874221860"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 hover:text-green-500 transition font-medium"
                >
                  <FaWhatsapp className="text-green-500" size={16} />
                  +91 7874221860 (WhatsApp)
                </a>
                <a
                  href="https://linkedin.com/in/mit-bhavsar"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-500 transition font-medium"
                >
                  <FaLinkedin className="text-blue-500" size={16} />
                  linkedin.com/in/mit-bhavsar
                </a>
                <a
                  href="https://github.com/mitbhavsaar"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition font-medium"
                >
                  <FaGithub className="text-gray-800 dark:text-white" size={16} />
                  github.com/mitbhavsaar
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right panel: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-7/12"
          >
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 bg-white dark:bg-gray-900 border border-gray-200/50 dark:border-gray-800/50 rounded-3xl shadow-xl space-y-6"
            >
              {/* Name */}
              <div className="relative group">
                <input
                  type="text"
                  name="name"
                  id="form-name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder=" "
                  required
                  className="peer w-full px-4 py-3.5 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500/25 focus:border-yellow-500 transition-all placeholder-transparent"
                />
                <label
                  htmlFor="form-name"
                  className="absolute left-4 top-3.5 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest transition-all duration-300 origin-[0] peer-placeholder-shown:text-sm peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-gray-400 peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-yellow-500 peer-[&:not(:placeholder-shown)]:top-1.5 peer-[&:not(:placeholder-shown)]:text-[10px] pointer-events-none"
                >
                  Full Name
                </label>
              </div>

              {/* Email */}
              <div className="relative group">
                <input
                  type="email"
                  name="email"
                  id="form-email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder=" "
                  required
                  className="peer w-full px-4 py-3.5 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500/25 focus:border-yellow-500 transition-all placeholder-transparent"
                />
                <label
                  htmlFor="form-email"
                  className="absolute left-4 top-3.5 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest transition-all duration-300 origin-[0] peer-placeholder-shown:text-sm peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-gray-400 peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-yellow-500 peer-[&:not(:placeholder-shown)]:top-1.5 peer-[&:not(:placeholder-shown)]:text-[10px] pointer-events-none"
                >
                  Email Address
                </label>
              </div>

              {/* Message */}
              <div className="relative group">
                <textarea
                  name="message"
                  id="form-message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder=" "
                  required
                  className="peer w-full px-4 py-3.5 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500/25 focus:border-yellow-500 transition-all placeholder-transparent"
                />
                <label
                  htmlFor="form-message"
                  className="absolute left-4 top-3.5 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest transition-all duration-300 origin-[0] peer-placeholder-shown:text-sm peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-gray-400 peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-yellow-500 peer-[&:not(:placeholder-shown)]:top-1.5 peer-[&:not(:placeholder-shown)]:text-[10px] pointer-events-none"
                >
                  Your Message
                </label>
              </div>

              <AnimatePresence mode="wait">
                {status.message && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`p-4 rounded-xl text-sm font-semibold flex items-center gap-3 border ${
                      status.type === "success"
                        ? "bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400 border-green-200/30"
                        : "bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 border-red-200/30"
                    }`}
                  >
                    {status.type === "success" && <FaCheckCircle className="text-green-500 flex-shrink-0" />}
                    {status.message}
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-yellow-500 hover:bg-yellow-600 disabled:opacity-50 text-black font-extrabold py-3.5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  "Processing..."
                ) : (
                  <>
                    <FaPaperPlane size={14} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
