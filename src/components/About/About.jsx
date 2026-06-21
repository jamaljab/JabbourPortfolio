import { motion } from "framer-motion";
import { portfolioData } from "../../data/portfolio.data";

export default function About() {
  const { about, location, age, availability, email, languages } = portfolioData;

  return (
    <section id="about" className="py-24 px-6 md:px-16 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto relative z-10"
      >
        <div className="text-center mb-16">
          <p className="text-neutral-400 font-medium text-sm mb-3 tracking-wider">À PROPOS</p>
          <h2 className="text-4xl md:text-5xl font-black text-white">Qui suis-je ?</h2>
          <div className="h-1 bg-white mx-auto mt-4 rounded-full w-16" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <p className="text-white dark:text-gray-200 leading-relaxed text-lg">
              {about}
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "📍", label: "Localisation", value: location },
                { icon: "🎂", label: "Âge", value: `${age} ans` },
                { icon: "💼", label: "Statut", value: availability },
                { icon: "✉️", label: "Email", value: email },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl bg-white border border-gray-200 hover:border-violet-500 shadow-sm hover:shadow-md transition-all">
                  <span className="text-xl">{item.icon}</span>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider">{item.label}</p>
                    <p className="text-sm font-medium text-gray-800">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-gray-200 shadow-lg">
            <h3 className="text-xl font-bold text-gray-800 mb-6">🌍 Langues</h3>
            
            <div className="space-y-4">
              {languages.map((lang) => (
                <div key={lang.name}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-gray-700 font-medium">{lang.name}</span>
                    <span className="text-sm font-semibold text-gray-600">{lang.level}</span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-200">
                    <div 
                      className="h-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-500"
                      style={{ 
                        width: lang.level === "Maternel" ? "100%" :
                               lang.level === "Courant" ? "90%" :
                               lang.level === "Langue de formation" ? "70%" : "50%"
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}