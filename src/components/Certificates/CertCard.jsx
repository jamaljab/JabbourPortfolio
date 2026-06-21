import { motion } from "framer-motion";

export default function CertCard({ cert, onClick, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.4) }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="cursor-pointer h-full group"
      onClick={() => onClick(cert)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onClick(cert);
      }}
    >
      <div className="h-full flex flex-col bg-white dark:bg-black border border-black/10 dark:border-white/10 group-hover:border-black dark:group-hover:border-white transition-all duration-300 shadow-sm group-hover:shadow-2xl rounded-2xl overflow-hidden">
        <div className="w-full aspect-[4/3] bg-black/5 dark:bg-white/5 flex items-center justify-center p-4 border-b border-black/10 dark:border-white/10 overflow-hidden relative">
          {cert.attestation ? (
            <img
              src={cert.attestation}
              alt={cert.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex flex-col items-center gap-2">
              <span className="text-6xl select-none">📜</span>
              <span className="text-white/80 text-[10px] font-bold uppercase tracking-widest bg-black/20 backdrop-blur-sm px-3 py-1 rounded-full">
                {cert.organisme}
              </span>
            </div>
          )}
          
          {cert.attestation && (
            <div className="absolute bottom-3 left-3 right-3">
              <span className="text-[8px] font-bold uppercase tracking-widest bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-full inline-block">
                {cert.organisme}
              </span>
            </div>
          )}
        </div>

        <div className="p-5 flex flex-col flex-1">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-bold text-base text-black dark:text-white line-clamp-2">
              {cert.name}
            </h3>
          </div>

          <p className="text-xs text-black/60 dark:text-white/60 mb-1">
            {cert.organisme}
          </p>
          
          <p className="text-[10px] text-black/40 dark:text-white/40 mb-3">
            📅 {cert.date}
          </p>

          <div className="mt-auto pt-3 border-t border-black/10 dark:border-white/10 flex items-center justify-between">
            <span className="text-[9px] uppercase font-bold tracking-wider px-3 py-1 rounded-full border border-black/20 dark:border-white/20 text-black dark:text-white">
              {cert.category}
            </span>
            <span className="text-xs text-black/40 dark:text-white/40 group-hover:text-black dark:group-hover:text-white transition-colors">
              Voir →
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}