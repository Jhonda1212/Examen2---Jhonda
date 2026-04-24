export default function BotonSimple({
  children,
  type = "button",
  onClick,
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`border border-border bg-stone-100 px-2 py-1 text-sm text-text ${className}`.trim()}
    >
      {children}
    </button>
  )
}
