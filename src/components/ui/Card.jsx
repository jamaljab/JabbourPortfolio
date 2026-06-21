export default function Card({ children, className = "", hover = true }) {
  return (
    <div
      className={`bg-white/5 backdrop-blur-md border border-white/10 border border-neutral-200
        dark:border-neutral-800 rounded-2xl p-6
        ${hover ? "transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/50 hover:shadow-lg hover:shadow-violet-500/10" : ""}
        ${className}`}
    >
      {children}
    </div>
  );
}