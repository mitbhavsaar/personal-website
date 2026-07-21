import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaStar, FaCodeBranch, FaRegFolderOpen } from "react-icons/fa";

function GitHubStats() {
  const [repos, setRepos] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        setLoading(true);
        // Fetch user profile
        const userRes = await fetch("https://api.github.com/users/mitbhavsaar");
        if (!userRes.ok) throw new Error("Failed to fetch user profile");
        const userData = await userRes.json();
        setUser(userData);

        // Fetch user repos (sorted by updated, limit to 6)
        const reposRes = await fetch("https://api.github.com/users/mitbhavsaar/repos?sort=updated&per_page=6");
        if (!reposRes.ok) throw new Error("Failed to fetch repositories");
        const reposData = await reposRes.json();
        
        // Filter out forks if desired, or keep them. Let's keep public original repos.
        setRepos(reposData);
      } catch (err) {
        console.error("GitHub fetch error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, []);

  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            GitHub Activity
          </h2>
          <div className="w-16 h-1 bg-yellow-500 mx-auto rounded-full"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-xl mx-auto">
            Live integration fetching recent code contributions, open-source repositories, and developer stats.
          </p>
        </motion.div>

        {loading ? (
          /* Loading Skeleton */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="animate-pulse bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-2xl h-44">
                <div className="h-5 bg-gray-300 dark:bg-gray-700 rounded w-1/2 mb-4"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-3/4 mb-4"></div>
                <div className="h-5 bg-gray-300 dark:bg-gray-700 rounded w-1/4"></div>
              </div>
            ))}
          </div>
        ) : error ? (
          /* Error Fallback */
          <div className="text-center py-10 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 rounded-2xl max-w-2xl mx-auto p-6">
            <p className="text-red-600 dark:text-red-400 mb-4">Failed to load live GitHub data: {error}</p>
            <a
              href="https://github.com/mitbhavsaar"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-gray-900 dark:bg-gray-800 text-white px-5 py-2.5 rounded-xl hover:bg-gray-800 dark:hover:bg-gray-700 transition"
            >
              <FaGithub size={18} />
              Go to Mit's GitHub Profile
            </a>
          </div>
        ) : (
          /* Main Content */
          <div className="max-w-6xl mx-auto space-y-12">
            {/* Stats Header */}
            {user && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 glass-card rounded-2xl text-center"
              >
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-yellow-500">{user.public_repos}</p>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium mt-1">Repositories</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-blue-500">{user.followers}</p>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium mt-1">Followers</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-green-500">{user.following}</p>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium mt-1">Following</p>
                </div>
                <div>
                  <a
                    href={user.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold text-xs sm:text-sm py-2.5 px-4 rounded-xl transition w-full mt-1"
                  >
                    <FaGithub size={16} />
                    View Profile
                  </a>
                </div>
              </motion.div>
            )}

            {/* Repos Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {repos.map((repo, i) => (
                <motion.a
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  key={repo.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="p-6 glass-card rounded-2xl flex flex-col justify-between h-48 border hover:border-yellow-500/50"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <FaRegFolderOpen className="text-yellow-500" size={18} />
                      <h3 className="font-bold text-gray-900 dark:text-white text-base truncate w-full">
                        {repo.name}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-4">
                      {repo.description || "No description provided."}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 font-semibold mt-auto pt-2 border-t border-gray-150/10">
                    <span className="bg-gray-100 dark:bg-gray-800 py-0.5 px-2.5 rounded-full text-yellow-650 dark:text-yellow-400">
                      {repo.language || "HTML"}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <FaStar className="text-amber-500" />
                        {repo.stargazers_count}
                      </span>
                      <span className="flex items-center gap-1">
                        <FaCodeBranch className="text-indigo-400" />
                        {repo.forks_count}
                      </span>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default GitHubStats;
