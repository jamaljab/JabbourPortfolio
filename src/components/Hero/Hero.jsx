import { motion } from "framer-motion";
import profileImg from "../../images/profile.png"; 

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 pt-24 pb-12 overflow-hidden select-none"
    >
      <div className="grid lg:grid-cols-12 gap-12 items-center w-full max-w-7xl mx-auto z-10">
        
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-blue-500 font-medium tracking-wide text-sm md:text-base mb-3"
          >
            Salut, je suis
          </motion.span>

<motion.h1
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.1 }}
  className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-bold tracking-tight leading-none"
>
  <span className="text-white">Jamal </span>
  <span className="relative inline-block">
    <span className="bg-gradient-to-r from-[#6b84ff] via-[#a78bfa] via-[#7c3aed] to-[#4667ff] bg-clip-text text-transparent animate-gradient-xy">
      Jabbour
    </span>
    <motion.span
      animate={{
        opacity: [0.2, 0.5, 0.2],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
      }}
      className="absolute inset-0 blur-2xl bg-gradient-to-r from-[#6b84ff] via-[#a78bfa] via-[#7c3aed] to-[#4667ff] -z-10"
    />
  </span>
</motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg md:text-xl font-medium text-gray-300"
          >
            Ingénieur d’étude et développement
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-2 text-xs md:text-sm font-semibold text-gray-500 tracking-widest uppercase space-x-1"
          >
            <span>JAVA</span> • <span>SPRING BOOT</span> • <span>REACTJS</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-6 text-sm md:text-base text-gray-400 font-light max-w-lg leading-relaxed"
          >
            Passionné par la conception d’applications performantes et évolutives avec des technologies modernes.
          </motion.p>

          {/* Boutons d'action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap items-center gap-4 mt-10"
          >
<button
  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
  className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium rounded-xl group bg-gradient-to-br from-purple-600 to-blue-500 hover:from-purple-600 hover:to-blue-500 hover:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-purple-500/25"
>
  <span className="absolute inset-0 w-full h-full bg-gradient-to-br from-purple-600/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
  
  <span className="relative px-6 py-3 transition-all ease-in duration-75 bg-black rounded-xl group-hover:bg-black/80 leading-5 flex items-center gap-2 z-10">
    Me contacter
    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  </span>
</button>

<button
  onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
  className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium rounded-xl group bg-gradient-to-br from-purple-600 to-blue-500 hover:from-purple-600 hover:to-blue-500 hover:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-purple-500/25"
>
  <span className="absolute inset-0 w-full h-full bg-gradient-to-br from-purple-600/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
  
  <span className="relative px-6 py-3 transition-all ease-in duration-75 bg-black rounded-xl group-hover:bg-black/80 leading-5 flex items-center gap-2 z-10">
    Voir mes projets
    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
    </svg>
  </span>
</button>
          </motion.div>
        </div>

        <div className="lg:col-span-5 flex justify-center items-center relative min-h-[480px]">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="absolute w-[290px] h-[290px] sm:w-[370px] sm:h-[370px] md:w-[410px] md:h-[410px] rounded-full border border-white/10 bg-white/[0.01] backdrop-blur-[1px] flex items-center justify-center"
          >
            <div className="w-[90%] h-[90%] rounded-full border border-white/5 flex items-center justify-center">
              <div className="w-[86%] h-[86%] rounded-full bg-white/[0.02] backdrop-blur-md shadow-[inset_0_0_20px_rgba(255,255,255,0.01)]" />
            </div>
          </motion.div>

          <div className="absolute top-1/2 left-0 -translate-y-1/2 text-white/10 font-mono text-lg select-none hidden sm:block">
            {"</>"}
          </div>
          <div className="absolute top-16 right-12 grid grid-cols-3 gap-1.5 opacity-15 hidden sm:grid">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="w-1 h-1 bg-white rounded-full" />
            ))}
          </div>

          <motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  className="relative w-80 h-80 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] z-10 flex justify-center items-center"
>
  <img
    src={profileImg}
    alt="Jamal Jabbour Portrait"
    className="w-full h-full object-contain pointer-events-none filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.65)] scale-105"
    style={{
      maskImage: 'linear-gradient(to top, transparent 0%, black 20%, black 100%)',
      WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 20%, black 100%)',
    }}
  />
</motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="absolute right-[-10px] sm:right-[-5px] top-1/4 z-20 flex flex-col bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl  min-w-[150px] shadow-2xl"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-emerald-400 text-xs font-semibold tracking-wide">Disponible</span>
            </div>
            <span className="text-[11px] text-gray-400 mt-1 font-light">Ouvert aux opportunités</span>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="w-full max-w-7xl mx-auto z-20 border border-white/10 bg-black/40 backdrop-blur-xl rounded-[24px] p-6 md:p-8 grid md:grid-cols-12 gap-8 items-center -mt-4 md:-mt-10"
      >
        <div className="md:col-span-4 flex items-center justify-around md:justify-start gap-12 border-b md:border-b-0 md:border-r border-white/10 pb-6 md:pb-0">
          <div>
            <div className="text-3xl font-bold text-white tracking-tight flex items-center gap-0.5">
              <span className="text-blue-500 text-2xl">+</span>10
            </div>
            <div className="text-[11px] text-gray-500 font-light mt-0.5">Projets réalisés</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white tracking-tight flex items-center gap-0.5">
              <span className="text-blue-500 text-2xl">+</span>20
            </div>
            <div className="text-[11px] text-gray-500 font-light mt-0.5">Certifications</div>
          </div>
        </div>

        <div className="md:col-span-8 flex flex-col">
          <span className="text-xs text-gray-500 font-medium tracking-wide mb-3 px-1">Technologies</span>
          <div className="flex flex-wrap items-center gap-2.5">
            {[
              { name: "React", icon: "⚛️" },
              { name: "Spring Boot", icon: "🍃" },
              { name: "Docker", icon: "🐳" },
              { name: "Java", icon: "☕" },
              { name: "JavaScript", icon: "🟨" },
              { name: "Tailwind CSS", icon: "🌊" },
            ].map((tech) => (
              <div
                key={tech.name}
                className="flex items-center gap-2 px-4 py-2 text-xs text-gray-300 font-medium rounded-xl bg-white/5 border border-white/5 shadow-sm hover:border-white/20 transition-colors duration-300"
              >
                <span>{tech.icon}</span>
                <span>{tech.name}</span>
              </div>
            ))}
            <div className="px-3 py-2 text-xs text-gray-500 rounded-xl bg-white/5 border border-white/5">
              •••
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}