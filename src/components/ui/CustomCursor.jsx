// components/ui/CustomCursor.jsx
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState([]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      setTrail((prev) => {
        const newTrail = [...prev, { x: e.clientX, y: e.clientY, id: Date.now() }];
        if (newTrail.length > 12) newTrail.shift();
        return newTrail;
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      <motion.div
        className="fixed pointer-events-none z-[9999]"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
        }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
      >
        <div className="relative w-8 h-8">
          <motion.div
            className="absolute inset-0 rounded-full border border-[#6b84ff] opacity-40"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.4, 0.1, 0.4],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
          <div className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-[#6b84ff] rounded-full -translate-x-1/2 -translate-y-1/2" />
        </div>
      </motion.div>
      {trail.map((point, index) => (
        <motion.div
          key={point.id}
          className="fixed pointer-events-none z-[9998]"
          initial={{ opacity: 0.6, scale: 1 }}
          animate={{
            x: point.x - 2,
            y: point.y - 2,
            opacity: 0,
            scale: 0.3,
          }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-1 h-1 bg-[#6b84ff] rounded-full" />
        </motion.div>
      ))}
    </>
  );
}