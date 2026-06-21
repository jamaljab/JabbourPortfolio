export default function Badge({ children, className = "" }) {
  return (
    <span
      className={`inline-block px-3 py-1 text-xs font-semibold rounded-full
        bg-violet-500/10 text-violet-400 border border-violet-500/20 ${className}`}
    >
      {children}
    </span>
  );
}