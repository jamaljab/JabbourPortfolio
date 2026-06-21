import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "../../data/portfolio.data";
import Badge from "../ui/Badge";

export default function Experience() {
  const [expandedIndex, setExpandedIndex] = useState(0);

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section id="experience" className="py-24 px-6 md:px-16 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/5 mb-4"
          >
            <span className="text-xs text-neutral-400 tracking-widest">Parcours</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-black text-white"
          >
            Expériences
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 60 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="h-0.5 bg-white mx-auto mt-4 rounded-full"
          />
        </div>

        <div className="relative pl-6 md:pl-8 border-l-2 border-violet-500/20 forced-colors:border-violet-500">
          {portfolioData.experiences.map((exp, i) => {
            const isExpanded = expandedIndex === i;
            
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative mb-6 last:mb-0"
              >
                <div className={`absolute -left-[2.15rem] md:-left-[2.65rem] top-6 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-neutral-950 shadow transition-all duration-300 ${
                  isExpanded 
                    ? "bg-gradient-to-br from-violet-500 to-cyan-400 scale-125 ring-4 ring-violet-500/10" 
                    : "bg-neutral-300 dark:bg-neutral-700"
                }`} />

                <div 
                  className={`bg-white dark:bg-neutral-900 border rounded-2xl transition-all duration-300 overflow-hidden ${
                    isExpanded 
                      ? "border-violet-500/40 shadow-lg shadow-violet-500/5 ring-1 ring-violet-500/20" 
                      : "border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 shadow-sm"
                  }`}
                >
                  <button
                    onClick={() => toggleExpand(i)}
                    className="w-full text-left p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 focus:outline-none select-none group"
                    aria-expanded={isExpanded}
                  >
                    <div className="flex items-center gap-4">
                      {exp.logo && (
  <a
    href={exp.website}
    target="_blank"
    rel="noopener noreferrer"
    onClick={(e) => e.stopPropagation()}
    className="flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 hover:border-violet-500 dark:hover:border-violet-500 transition-all hover:shadow-lg hover:scale-105"
    title={`Visiter le site de ${exp.company}`}
  >
    <img 
      src={exp.logo} 
      alt={`Logo ${exp.company}`}
      className="w-full h-full object-contain p-2"
      loading="lazy"
    />
  </a>
)}
                      
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-bold text-lg text-neutral-900 dark:text-white group-hover:text-violet-500 dark:group-hover:text-violet-400 transition-colors">
                            {exp.title}
                          </h3>
                          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-violet-500/10 text-violet-600 dark:text-violet-400">
                            {exp.type}
                          </span>
                        </div>
                        <p className="text-neutral-500 dark:text-neutral-400 text-sm flex items-center gap-1.5">
                          {exp.company} · <span className="text-xs text-neutral-400">{exp.location}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 self-end sm:self-center">
                      <span className="text-xs font-medium px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700 whitespace-nowrap">
                        {exp.period}
                      </span>
                      <svg 
                        className={`w-5 h-5 text-neutral-400 transition-transform duration-300 ${isExpanded ? "rotate-180 text-violet-500" : ""}`} 
                        fill="none" viewBox="0 0 24 24" stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 pt-2 border-t border-neutral-100 dark:border-neutral-800/60 bg-neutral-50/50 dark:bg-neutral-900/50">
                          
                          <ul className="space-y-3 mb-6">
                            {exp.bullets.map((b, j) => (
                              <li key={j} className="flex gap-3 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                                <span className="text-violet-500 mt-1 flex-shrink-0 text-xs">◆</span>
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-neutral-100 dark:border-neutral-800/60">
                            <div className="flex flex-wrap gap-1.5 max-w-xl">
                              {exp.stack.map((t) => (
                                <Badge key={t}>{t}</Badge>
                              ))}
                            </div>

                            {exp.certificate && (
                              <a
                                href={exp.certificate}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 rounded-xl shadow-sm hover:shadow-md transition-all self-start sm:self-center group/btn"
                              >
                                <span>Voir le Certificat</span>
                                <svg 
                                  className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" 
                                  fill="none" viewBox="0 0 24 24" stroke="currentColor"
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                              </a>
                            )}
                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}