const Pagination = ({ page, totalPages, onChange }) => {
  if (totalPages <= 1) return null; // صفحة واحدة بس، مفيش داعي للأزرار

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const btn =
    "h-8 min-w-8 rounded-full px-3 text-xs font-medium transition disabled:opacity-40";

  return (
    <nav className="mt-8 flex flex-wrap items-center justify-center gap-2">
      <button
        className={`${btn} bg-surface-muted text-text-secondary`}
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
      >
        Prev
      </button>

      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={`${btn} ${
            p === page
              ? "bg-brand-primary text-white"
              : "bg-surface-muted text-text-secondary"
          }`}
        >
          {p}
        </button>
      ))}

      <button
        className={`${btn} bg-surface-muted text-text-secondary`}
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
      >
        Next
      </button>
    </nav>
  );
};

export default Pagination;
