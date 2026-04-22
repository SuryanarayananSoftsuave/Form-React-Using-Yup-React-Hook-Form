import { useState } from "react";

export function TagsField({ values = [], onChange, placeholder }) {
  const [draft, setDraft] = useState("");

  const add = (raw) => {
    const t = raw.trim();
    if (!t) return;
    if (values.includes(t)) {
      setDraft("");
      return;
    }
    onChange([...values, t]);
    setDraft("");
  };

  const remove = (tag) => {
    onChange(values.filter((x) => x !== tag));
  };

  return (
    <div className="tags-field">
      <div className="tags-chips">
        {values.map((tag) => (
          <span key={tag} className="tag-chip">
            {tag}
            <button type="button" className="tag-remove" onClick={() => remove(tag)} aria-label={`Remove ${tag}`}>
              ×
            </button>
          </span>
        ))}
      </div>
      <input
        type="text"
        className="input tags-input"
        placeholder={placeholder}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            add(draft);
          }
          if (e.key === "Backspace" && !draft && values.length) {
            remove(values[values.length - 1]);
          }
        }}
        onBlur={() => add(draft)}
      />
    </div>
  );
}
