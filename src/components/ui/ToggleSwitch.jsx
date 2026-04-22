/** Accessible toggle implemented as a styled checkbox (matches RHF boolean). */
export function ToggleSwitch({ id, checked, onChange, label, disabled }) {
  return (
    <label className="toggle" htmlFor={id}>
      <input
        id={id}
        type="checkbox"
        className="toggle-input"
        role="switch"
        aria-checked={checked}
        checked={!!checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
      />
      <span className="toggle-track" aria-hidden>
        <span className="toggle-thumb" />
      </span>
      <span className="toggle-label">{label}</span>
    </label>
  );
}
