import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "../../data/portfolio.data";
import CertCard from "./CertCard";

const certCategories = ["Tous", ...new Set(portfolioData.certificates.map(c => c.category))];
const certOrganismes = ["Tous", ...new Set(portfolioData.certificates.map(c => c.organisme))];

export default function Certificates() {
  const [activeFilter, setActiveFilter] = useState("Tous");
  const [filterType, setFilterType] = useState("categorie"); // "categorie" ou "organisme"
  const [selectedCert, setSelectedCert] = useState(null);

  const closeModal = () => setSelectedCert(null);

  useEffect(() => {
    if (selectedCert) {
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
  }, [selectedCert]);

  useEffect(() => {
    setActiveFilter("Tous");
  }, [filterType]);

  const filtered =
    activeFilter === "Tous"
      ? portfolioData.certificates
      : portfolioData.certificates.filter((c) => {
          if (filterType === "categorie") {
            return c.category === activeFilter;
          } else {
            return c.organisme === activeFilter;
          }
        });

  const filterOptions = filterType === "categorie" ? certCategories : certOrganismes;

  return (
    <section id="certificates" className="py-24 px-6 md:px-16 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/5 mb-4"
          >
            <span className="text-xs text-neutral-400 tracking-widest">Certifications</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-black text-white"
          >
            Certificats
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 60 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="h-0.5 bg-white mx-auto mt-4 rounded-full"
          />
          
          <p className="text-white/60 mt-6 max-w-2xl mx-auto text-sm">
            Cliquez sur un certificat pour découvrir ses détails
          </p>
        </div>

        <div className="flex justify-center mb-6">
          <div className="inline-flex p-1 rounded-full bg-white/5 border border-white/10">
            <button
              onClick={() => setFilterType("categorie")}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300
                ${filterType === "categorie"
                  ? "bg-white text-black"
                  : "text-white/60 hover:text-white hover:bg-white/10"
                }`}
            >
              Par catégorie
            </button>
            <button
              onClick={() => setFilterType("organisme")}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300
                ${filterType === "organisme"
                  ? "bg-white text-black"
                  : "text-white/60 hover:text-white hover:bg-white/10"
                }`}
            >
              Par organisme
            </button>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filterOptions.map((item) => (
            <button
              key={item}
              onClick={() => setActiveFilter(item)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300
                ${activeFilter === item
                  ? "bg-white text-black border border-white"
                  : "bg-white/5 text-white/60 border border-white/10 hover:bg-white/10 hover:text-white"
                }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((cert, i) => (
            <CertCard
              key={cert.id}
              cert={cert}
              onClick={setSelectedCert}
              index={i}
            />
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedCert && (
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
              className="relative w-full max-w-3xl bg-black rounded-2xl border border-white/10 shadow-2xl max-h-[90vh] overflow-y-auto z-10 my-auto"
            >
              <button
                onClick={closeModal}
                aria-label="Fermer"
                className="absolute top-4 right-4 z-20 p-2 rounded-full border border-white/20 text-white hover:bg-white/5 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="p-6 md:p-8">
                {selectedCert.attestation ? (
                  <div className="w-full rounded-xl overflow-hidden border border-white/10 bg-white/5 mb-6">
                    <img
                      src={selectedCert.attestation}
                      alt={selectedCert.name}
                      className="w-full h-auto object-cover"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="w-full h-40 rounded-xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center border border-white/10 mb-6">
                    <span className="text-7xl select-none">📜</span>
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl font-black text-white">
                      {selectedCert.name}
                    </h3>
                    <p className="text-white/60 text-sm font-medium mt-1">
                      {selectedCert.organisme}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <span className="text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full border border-white/20 text-white/80">
                      📅 {selectedCert.date}
                    </span>
                    <span className="text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full border border-white/20 text-white/80">
                      {selectedCert.category}
                    </span>
                  </div>

                  {selectedCert.desc && (
                    <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-white/40 mb-2">
                        Description
                      </h4>
                      <p className="text-sm text-white/70 leading-relaxed">
                        {selectedCert.desc}
                      </p>
                    </div>
                  )}

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-white text-black">
                      Certifié
                    </span>
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border border-white/20 text-white/60">
                      {selectedCert.category}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}