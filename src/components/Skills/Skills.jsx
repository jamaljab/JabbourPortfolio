import { motion } from "framer-motion";
import { portfolioData } from "../../data/portfolio.data";

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 md:px-16 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/3 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto relative z-10"
      >
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/5 mb-4"
          >
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-black text-white"
          >
            Compétences
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 60 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="h-0.5 bg-white mx-auto mt-4 rounded-full"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.skills.map((cat, index) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="group"
            >
              <div className="p-6 rounded-2xl bg-white dark:bg-white/90 border border-gray-200 dark:border-gray-300 hover:border-violet-500 dark:hover:border-violet-400 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-200 dark:border-gray-300">
                  <div className="p-2.5 rounded-xl bg-gray-100 dark:bg-gray-100 group-hover:bg-violet-100 dark:group-hover:bg-violet-100 transition-colors duration-300">
                    <span className="text-2xl">{cat.icon}</span>
                  </div>
                  <div>
                    <span className="font-bold text-gray-800 dark:text-gray-800 text-sm block">
                      {cat.category}
                    </span>
                    <span className="text-[10px] text-gray-500 dark:text-gray-500">
                      {cat.items.length} items
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <motion.span
                      key={item}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg
                        bg-gray-50 dark:bg-gray-50 hover:bg-violet-50
                        border border-gray-200 dark:border-gray-200 hover:border-violet-300
                        text-gray-700 dark:text-gray-700 hover:text-violet-700
                        transition-all duration-200 cursor-default
                        shadow-sm hover:shadow-md"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}