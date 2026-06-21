export default function Button({ children, variant = "primary", className = "", ...props }) {
  const base = "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 cursor-pointer";
  const variants = {
    primary: "bg-gradient-to-r from-violet-600 to-cyan-500 text-white hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/30",
    outline: "border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-violet-500 hover:text-violet-500 bg-transparent",
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}