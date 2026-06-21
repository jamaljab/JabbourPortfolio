import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "../../data/portfolio.data";

export default function Education() {
  const [selectedEdu, setSelectedEdu] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (edu) => {
    setSelectedEdu(edu);
    setIsModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = "unset";
    setTimeout(() => setSelectedEdu(null), 300);
  };

  const getMentionColor = (mention) => {
    if (mention === "Très Bien") return "text-amber-500";
    if (mention === "Bien") return "text-emerald-500";
    return "text-neutral-400";
  };

  const getBadgeColor = (index) => {
    const colors = [
      "from-violet-600 to-indigo-500",
      "from-blue-600 to-cyan-500",
      "from-emerald-600 to-teal-500",
      "from-amber-600 to-orange-500",
      "from-rose-600 to-pink-500",
    ];
    return colors[index % colors.length];
  };

  return (
    <section id="education" className="relative py-24 px-6 md:px-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="relative max-w-6xl mx-auto"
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
            <span className="text-xs text-neutral-400 tracking-widest">Formation</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-black text-white"
          >
            Parcours Académique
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
            Cliquez sur un Element pour découvrir tous les détails
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-500 via-cyan-500 to-transparent" />

          <div className="space-y-12">
            {portfolioData.education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-4 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 border-4 border-white dark:border-neutral-900 shadow-lg z-10" />

                <motion.div
                  whileHover={{ scale: 1.02, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full md:w-[calc(50%-2rem)] ml-12 md:ml-0 ${
                    index % 2 === 0 ? "md:pr-8" : "md:pl-8"
                  }`}
                >
                  <div
                    onClick={() => openModal(edu)}
                    className="group relative cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-violet-500/20 to-cyan-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative p-6 rounded-2xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-white/20 dark:border-neutral-800/50 shadow-lg hover:shadow-2xl transition-all duration-300">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg md:text-xl font-bold text-neutral-900 dark:text-white line-clamp-2">
                            {edu.degree}
                          </h3>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-violet-500 flex-shrink-0"></span>
                            <p className="text-sm text-neutral-600 dark:text-neutral-400 truncate">
                              {edu.school}
                            </p>
                          </div>
                        </div>
                        <span className={`flex-shrink-0 px-3 py-1 text-xs font-bold text-white rounded-full bg-gradient-to-r ${getBadgeColor(index)}`}>
                          {edu.specialty.split(",")[0].trim()}
                        </span>
                      </div>

                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                        <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
                          <span></span>
                          <span>{edu.period}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs font-medium text-violet-500 dark:text-violet-400 opacity-0 group-hover:opacity-100 transition-opacity">
                          <span>Voir détails</span>
                          <span className="text-lg">→</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isModalOpen && selectedEdu && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed inset-4 md:inset-20 z-50 flex items-center justify-center"
            >
              <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-neutral-900 rounded-3xl shadow-2xl border border-white/20 dark:border-neutral-800/50">
                <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm">
                  <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
                    Détails du Diplôme
                  </h2>
                  <button
                    onClick={closeModal}
                    className="p-2 rounded-full hover:bg-violet-100 dark:hover:bg-violet-900/30 transition-colors text-violet-500 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300"
                  >
                    <span className="text-2xl">✕</span>
                  </button>
                </div>

                <div className="p-6 space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-neutral-900 dark:text-white">
                      {selectedEdu.degree}
                    </h3>
                    <p className="text-violet-500 dark:text-violet-400 font-medium">
                      {selectedEdu.specialty}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                      <span></span>
                      <span>{selectedEdu.school}</span>
                    </div>
                    <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                      <span></span>
                      <span>{selectedEdu.period}</span>
                    </div>
                    <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                      <span></span>
                      <span>{selectedEdu.city}, {selectedEdu.country}</span>
                    </div>
                  </div>

                  {selectedEdu.mention && (
                    <div className={`flex items-center gap-2 text-sm font-medium ${getMentionColor(selectedEdu.mention)}`}>
                      <span></span>
                      <span>Mention: {selectedEdu.mention}</span>
                    </div>
                  )}

                  {selectedEdu.schoolDesc && (
                    <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700">
                      <div className="flex items-start gap-3">
                        <span className="text-violet-500 text-xl"></span>
                        <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                          {selectedEdu.schoolDesc}
                        </p>
                      </div>
                    </div>
                  )}

                  {selectedEdu.attestation && (
                    <div className="mt-4">
                      <div className="p-4 rounded-xl bg-gradient-to-br from-violet-50 to-cyan-50 dark:from-violet-950/30 dark:to-cyan-950/30 border border-violet-200 dark:border-violet-800/30">
                        <p className="text-sm text-center text-neutral-600 dark:text-neutral-400 mb-3">
                           Attestation
                        </p>
                        <img 
                          src={selectedEdu.attestation} 
                          alt={`Attestation ${selectedEdu.degree}`}
                          className="w-full h-auto rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}