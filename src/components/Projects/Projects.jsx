import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "../../data/portfolio.data";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const closeModal = () => setSelectedProject(null);
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
      const onKeyDown = (e) => {
        if (e.key === "Escape") closeModal();
      };
      window.addEventListener("keydown", onKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", onKeyDown);
      };
    }
  }, [selectedProject]);

  return (
    <section id="projects" className="py-24 px-6 md:px-16 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="text-center mb-16">
          <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/5 mb-4"
          >
            <span className="text-xs text-neutral-400 tracking-widest">Réalisations</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-black text-white"
          >
            Projets
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 60 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="h-0.5 bg-white mx-auto mt-4 rounded-full"
          />
        </div>
        <div className="h-0.5 bg-black dark:bg-white mx-auto mt-4 rounded-full w-[60px]" />
          <p className=" dark:text-white/60 mt-6 max-w-2xl mx-auto text-sm">
            Cliquez sur un projet pour découvrir ses détails
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.projects.map((p, i) => {
            const flatStack = Object.values(p.stack || {}).flat();
            const previewStack = flatStack.slice(0, 3);
            const remaining = flatStack.length - previewStack.length;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.4) }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="cursor-pointer h-full group"
                onClick={() => setSelectedProject(p)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setSelectedProject(p);
                }}
              >
                <div className="h-full flex flex-col bg-white dark:bg-black border border-black/10 dark:border-white/10 group-hover:border-black dark:group-hover:border-white transition-all duration-300 shadow-sm group-hover:shadow-2xl rounded-2xl overflow-hidden">
                  <div className="w-full aspect-[4/3] bg-black/5 dark:bg-white/5 flex items-center justify-center p-8 border-b border-black/10 dark:border-white/10 overflow-hidden">
                    {p.logo ? (
                      <img
                        src={p.logo}
                        alt={p.title}
                        className="w-50 h-50 object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <span className="text-7xl select-none">💻</span>
                    )}
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-bold text-lg text-black dark:text-white">
                        {p.title}
                      </h3>
                      <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border border-black/20 dark:border-white/20 text-black dark:text-white whitespace-nowrap flex-shrink-0">
                        {p.type}
                      </span>
                    </div>

                    <p className="text-xs text-black/60 dark:text-white/60 leading-relaxed line-clamp-2 mb-3">
                      {p.desc}
                    </p>

                    <div className="mt-auto pt-3 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center gap-1">
                      {previewStack.map((t) => (
                        <span
                          key={t}
                          className="text-[8px] px-2 py-0.5 rounded border border-black/20 dark:border-white/20 text-black dark:text-white"
                        >
                          {t}
                        </span>
                      ))}
                      {remaining > 0 && (
                        <span className="text-[8px] text-black/40 dark:text-white/40 font-bold ml-1">
                          +{remaining}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/jamaljab"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-black dark:bg-white text-white dark:text-black hover:bg-black/80 dark:hover:bg-white/80 transition-all duration-300 text-sm font-medium"
          >
            Voir tous les projets sur GitHub
          </a>
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-4xl bg-white dark:bg-black rounded-2xl border border-black/10 dark:border-white/10 shadow-2xl max-h-[90vh] overflow-y-auto z-10 my-auto"
            >
              <button
                onClick={closeModal}
                aria-label="Fermer"
                className="absolute top-4 right-4 z-20 p-2 rounded-full border border-black/20 dark:border-white/20 text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-center gap-6 pb-6 border-b border-black/10 dark:border-white/10">
                  <div className="w-24 h-24 rounded-xl bg-black/5 dark:bg-white/5 p-3 flex items-center justify-center border border-black/10 dark:border-white/10 flex-shrink-0">
                    {selectedProject.logo ? (
                      <img src={selectedProject.logo} alt="" className="w-full h-full object-contain" />
                    ) : (
                      <span className="text-5xl select-none">💻</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-3xl font-black text-black dark:text-white flex items-center gap-3 flex-wrap">
                      {selectedProject.title}
                      <span className="text-xs font-normal px-3 py-1 rounded-full border border-black/20 dark:border-white/20 text-black dark:text-white">
                        {selectedProject.type}
                      </span>
                    </h3>
                    {selectedProject.slogan && (
                      <p className="text-sm text-black/60 dark:text-white/60 font-medium mt-1">
                        {selectedProject.slogan}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className="text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full border border-black/20 dark:border-white/20 text-black dark:text-white">
                        📅 {selectedProject.date}
                      </span>
                      <span className="text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full border border-black/20 dark:border-white/20 text-black dark:text-white">
                        ⚙️ {selectedProject.status}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="grid md:grid-cols-3 gap-6 my-6">
                  <div className="md:col-span-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-black/40 dark:text-white/40 mb-3">
                      Description
                    </h4>
                    <p className="text-sm text-black/70 dark:text-white/70 leading-relaxed bg-black/5 dark:bg-white/5 p-4 rounded-xl border border-black/10 dark:border-white/10">
                      {selectedProject.desc}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-black/40 dark:text-white/40 mb-3">
                      Stack technique
                    </h4>
                    <div className="bg-black/5 dark:bg-white/5 p-4 rounded-xl border border-black/10 dark:border-white/10 space-y-3">
                      {Object.entries(selectedProject.stack || {}).map(([key, values]) => {
                        if (!values || values.length === 0) return null;
                        return (
                          <div key={key}>
                            <span className="text-[10px] text-black/40 dark:text-white/40 capitalize block mb-1 font-mono">
                              {key}
                            </span>
                            <div className="flex flex-wrap gap-1">
                              {values.map((v) => (
                                <span
                                  key={v}
                                  className="text-[9px] px-2 py-0.5 rounded border border-black/20 dark:border-white/20 text-black dark:text-white"
                                >
                                  {v}
                                </span>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {selectedProject.photos && selectedProject.photos.length > 0 && (
                  <div className="pt-4 border-t border-black/10 dark:border-white/10">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-black/40 dark:text-white/40 mb-4">
                      Captures d'écran
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-4 max-h-[400px] overflow-y-auto pr-1">
                      {selectedProject.photos.map((photo, index) => (
                        <div
                          key={index}
                          className="rounded-xl overflow-hidden border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5"
                        >
                          <img
                            src={photo}
                            alt={`Capture ${index + 1}`}
                            className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-6 pt-5 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-3">
                    {selectedProject.deployed && selectedProject.deployUrl && (
                      <a
                        href={selectedProject.deployUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white dark:text-black bg-black dark:bg-white hover:bg-black/80 dark:hover:bg-white/80 transition-all"
                      >
                        🚀 Voir le site
                      </a>
                    )}

                    {selectedProject.repoVisibility === "public" && selectedProject.repoUrl && (
                      <a
                        href={selectedProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-black dark:text-white border border-black/20 dark:border-white/20 hover:bg-black/5 dark:hover:bg-white/5 transition-all"
                      >
                        📂 Code source
                      </a>
                    )}

                    {selectedProject.repoVisibility === "private" && (
                      <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-black/40 dark:text-white/40 border border-black/10 dark:border-white/10 cursor-not-allowed">
                        🔒 Code source privé
                      </span>
                    )}
                  </div>

                  {selectedProject.repoVisibility && (
                    <span className="text-[10px] uppercase font-mono tracking-wider font-bold px-3 py-1 rounded border border-black/20 dark:border-white/20 text-black dark:text-white">
                      {selectedProject.repoVisibility}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}