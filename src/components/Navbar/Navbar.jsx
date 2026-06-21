import { useState } from "react";
import { useScrollSpy } from "../../hooks/useScrollSpy";
import { motion, AnimatePresence } from "framer-motion";
import cvFile from "../../files/JABBOURE_RESUME.pdf";

const NAV_LINKS = [
  { href: "#home", label: "Accueil" },
  { href: "#about", label: "À propos" },
  { href: "#skills", label: "Compétences" },
  { href: "#experience", label: "Expérience" },
  { href: "#projects", label: "Projets" },
  { href: "#education", label: "Parcours Académique" },
  { href: "#certificates", label: "certificates" },
  { href: "#contact", label: "Contact" },
];

const SECTION_IDS = NAV_LINKS.map((l) => l.href.replace("#", ""));

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useScrollSpy(SECTION_IDS);

  const handleDownloadCV = () => {
    const a = document.createElement("a");
    a.href = cvFile;
    a.download = "JABBOURE_RESUME.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-20 px-6 md:px-16 flex items-center justify-between bg-black/10 backdrop-blur-md border-b border-white/5">
      <div className="flex items-center">
        <a href="#home" className="text-xl font-bold tracking-wider text-white flex items-center gap-0.5">
          J<span className="text-blue-500">J</span>
        </a>
      </div>

      <div className="hidden md:flex items-center gap-8">
        {NAV_LINKS.map(({ href, label }) => {
          const id = href.replace("#", "");
          const isActive = activeId === id || (id === "home" && !activeId);

          return (
            <a
              key={href}
              href={href}
              className={`relative text-sm font-normal tracking-wide transition-colors duration-300 ${
                isActive ? "text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              {label}
              {isActive && (
                <motion.span
                  layoutId="activeDot"
                  className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-blue-500 rounded-full"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </a>
          );
        })}
      </div>

      <div className="hidden md:flex items-center">
        <button
          onClick={handleDownloadCV}
          className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-white border border-white/10 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300"
        >
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Télécharger CV
        </button>
      </div>

      <button
        className="md:hidden flex flex-col gap-1.5 p-1 z-50"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle Menu"
      >
        <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
        <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
        <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-0 left-0 right-0 h-screen bg-black/90 backdrop-blur-lg flex flex-col justify-center items-center gap-6 z-40"
          >
            {NAV_LINKS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="text-lg font-medium text-gray-300 hover:text-white transition-colors"
              >
                {label}
              </a>
            ))}
            <button
              onClick={() => {
                setMenuOpen(false);
                handleDownloadCV();
              }}
              className="mt-4 flex items-center gap-2 px-6 py-3 text-sm font-medium text-white border border-white/10 rounded-xl bg-white/5"
            >
              Télécharger CV
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}