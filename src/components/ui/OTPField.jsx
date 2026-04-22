import { useRef } from "react";

const BOXES = 6;

/** Single string value of 6 digits; empty boxes count as ''. */
export function OTPField({ value = "", onChange, name, disabled, errorId }) {
  const digits = (value || "").slice(0, BOXES).split("");
  while (digits.length < BOXES) digits.push("");

  const inputsRef = useRef([]);

  const handleChange = (index, raw) => {
    const d = raw.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[index] = d || "";
    const joined = next.join("").replace(/\D/g, "").slice(0, BOXES);
    onChange?.(joined);
    if (d && index < BOXES - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, BOXES);
    onChange?.(pasted);
    const focusIdx = Math.min(pasted.length, BOXES - 1);
    inputsRef.current[focusIdx]?.focus();
  };

  return (
    <div className="otp-row" role="group" aria-labelledby={errorId}>
      {Array.from({ length: BOXES }).map((_, i) => (
        <input
          key={i}
          ref={(el) => {
            inputsRef.current[i] = el;
          }}
          type="text"
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          maxLength={1}
          name={name}
          className="otp-cell"
          value={digits[i] ?? ""}
          disabled={disabled}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={handlePaste}
          aria-invalid={!!errorId}
        />
      ))}
    </div>
  );
}
