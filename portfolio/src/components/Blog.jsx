import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaBookOpen, FaCalendarAlt, FaClock, FaArrowRight } from "react-icons/fa";

function Blog() {
  const posts = [
    {
      title: "Mastering OWL Components in Odoo 18",
      category: "Odoo Framework",
      date: "July 12, 2026",
      readTime: "6 min read",
      description:
        "Learn how to leverage Odoo Web Library (OWL) hooks, state management, and patch utilities to build modern reactive ERP user interfaces.",
      content:
        "Odoo 18 introduces powerful updates to its OWL components. In this guide, we dive deep into how state changes trigger re-renders, how to register widgets in the Odoo registry, and how to patch existing native components (like the Form or POS controllers) without mutating the core files. We look at XML templates (QWeb) inheritance, event delegation, and utilizing standard Owl hooks like `onWillStart`, `onMounted`, and `useState` for asynchronous API fetches."
    },
    {
      title: "Optimizing PostgreSQL Queries in Python Odoo ORM",
      category: "Backend & DB",
      date: "June 28, 2026",
      readTime: "8 min read",
      description:
        "Explore advanced techniques to avoid the N+1 query problem, configure indices, and write efficient Odoo domain searches.",
      content:
        "Database performance is the heart of ERP systems. This article explains how the Odoo ORM translates Python calls like `search` and `write` into SQL. We compare `mapped()` vs loops, demonstrate how to use `read_group()` for bulk aggregate math, and show how to use PostgreSQL EXPLAIN to trace slow queries. Lastly, we cover setting custom index declarations (`index=True`) on custom models to speed up searches on millions of records."
    },
    {
      title: "Speech Recognition Search in eCommerce Web Controllers",
      category: "Odoo eCommerce",
      date: "May 15, 2026",
      readTime: "5 min read",
      description:
        "Step-by-step tutorial on implementing browser SpeechRecognition APIs inside OWL and binding them to backend Odoo search queries.",
      content:
        "Adding speech-to-text to eCommerce stores changes user engagement. We show how to trigger browser Web Speech API within an OWL widget, capture search phrases, and execute web-controller route calls `/shop/voice_search` asynchronously to return dynamic products. The implementation covers handling ambient noise, browser permissions fallback, and updating the cart DOM in real-time."
    }
  ];

  const [activePost, setActivePost] = useState(null);

  return (
    <section id="blog" className="py-24 bg-white dark:bg-gray-950">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Technical Blog
          </h2>
          <div className="w-16 h-1 bg-yellow-500 mx-auto rounded-full"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Deep-dives into Odoo ERP customizations, OWL framework insights, Python optimization, and web engineering.
          </p>
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {posts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div className="p-6">
                <span className="bg-yellow-100 dark:bg-yellow-950/40 text-yellow-700 dark:text-yellow-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {post.category}
                </span>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-4 mb-3 hover:text-yellow-500 dark:hover:text-yellow-400 transition-colors">
                  {post.title}
                </h3>

                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 leading-relaxed mb-6">
                  {post.description}
                </p>
              </div>

              <div className="p-6 border-t border-gray-150/10 flex items-center justify-between mt-auto">
                <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <FaCalendarAlt />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FaClock />
                    {post.readTime}
                  </span>
                </div>

                <button
                  onClick={() => setActivePost(post)}
                  className="text-accent-light dark:text-yellow-400 hover:text-yellow-700 dark:hover:text-yellow-300 font-bold text-sm flex items-center gap-1.5 transition"
                >
                  Read
                  <FaArrowRight size={12} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal Overlay for Full Post */}
        {activePost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white dark:bg-gray-900 max-w-2xl w-full rounded-2xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col border border-gray-200 dark:border-gray-800"
            >
              <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
                <span className="bg-yellow-100 dark:bg-yellow-950/40 text-yellow-700 dark:text-yellow-400 text-xs font-bold px-3 py-1 rounded-full uppercase">
                  {activePost.category}
                </span>
                <button
                  onClick={() => setActivePost(null)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-450 dark:hover:text-white font-bold text-xl"
                >
                  &times;
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-4">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {activePost.title}
                </h3>
                <div className="flex gap-4 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1.5">
                    <FaCalendarAlt />
                    {activePost.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FaClock />
                    {activePost.readTime}
                  </span>
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-base leading-relaxed whitespace-pre-line pt-2">
                  {activePost.content}
                </p>
              </div>

              <div className="p-6 border-t border-gray-200 dark:border-gray-800 flex justify-end">
                <button
                  onClick={() => setActivePost(null)}
                  className="bg-gray-900 dark:bg-gray-800 text-white font-semibold px-6 py-2 rounded-xl hover:bg-gray-800 dark:hover:bg-gray-700 transition"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Blog;
