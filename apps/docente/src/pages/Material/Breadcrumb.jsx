export default function Breadcrumb({ items = [], actual }) {
  return (
    <nav className="flex items-center flex-wrap gap-1.5 text-xs md:text-sm font-bold text-gray-400 mb-4 select-none">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <button
            onClick={item.onClick}
            disabled={!item.onClick}
            className={`transition ${
              item.onClick ? "hover:text-[#4E7CAD] cursor-pointer" : "cursor-default"
            }`}
          >
            {item.label}
          </button>
          <span className="text-gray-300">/</span>
        </span>
      ))}
      <span className="text-[#031B45]">{actual}</span>
    </nav>
  );
}