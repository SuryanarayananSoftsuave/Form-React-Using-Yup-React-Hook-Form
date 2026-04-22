import { useMemo, useState, useRef, useEffect } from "react";

/** Local query state resets when parent remounts (use key on form submit / employeeId). */
export function ManagerAutocomplete({ managers, value, onChange, placeholder }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return managers.slice(0, 8);
    return managers.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q) ||
        m.id.toLowerCase().includes(q)
    );
  }, [managers, query]);

  useEffect(() => {
    const onDoc = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  return (
    <div className="autocomplete" ref={rootRef}>
      <input
        type="search"
        className="input"
        placeholder={placeholder}
        autoComplete="off"
        value={query}
        onFocus={() => setOpen(true)}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
          if (!e.target.value) onChange("");
        }}
      />
      {open && filtered.length > 0 && (
        <ul className="autocomplete-list" role="listbox">
          {filtered.map((m) => (
            <li key={m.id}>
              <button
                type="button"
                className="autocomplete-option"
                role="option"
                aria-selected={value === m.id}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  onChange(m.id);
                  setQuery(m.name);
                  setOpen(false);
                }}
              >
                <span className="autocomplete-name">{m.name}</span>
                <span className="autocomplete-meta">{m.department}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
