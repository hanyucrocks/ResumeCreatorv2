export function Button({ children, className = "", ...props }) {
  return (
    <button
      className={`px-4 py-2 rounded-md bg-violet-400 text-white hover:bg-slate-700 transition ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
