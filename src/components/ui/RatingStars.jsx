export function RatingStars({ value, onChange, max = 5, name, labelledBy }) {
  return (
    <div className="rating-stars" role="radiogroup" aria-labelledby={labelledBy}>
      {Array.from({ length: max }).map((_, i) => {
        const star = i + 1;
        const active = star <= (value || 0);
        return (
          <button
            key={star}
            type="button"
            name={name}
            className={`rating-star ${active ? "rating-star--active" : ""}`}
            aria-checked={value === star}
            role="radio"
            onClick={() => onChange(star)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                e.preventDefault();
                onChange(Math.min(max, (value || 0) + 1));
              }
              if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                e.preventDefault();
                onChange(Math.max(1, (value || 0) - 1));
              }
            }}
            title={`${star} star${star > 1 ? "s" : ""}`}
          >
            ★
          </button>
        );
      })}
      <span className="rating-value" aria-live="polite">
        {value ? `${value} / ${max}` : "Not rated"}
      </span>
    </div>
  );
}
