import { useRef, useImperativeHandle, forwardRef, useEffect } from "react";
import SignatureCanvas from "react-signature-canvas";

export const SignatureField = forwardRef(function SignatureField({ onChange }, ref) {
  const padRef = useRef(null);

  useImperativeHandle(ref, () => ({
    clear: () => {
      padRef.current?.clear();
      onChange("");
    },
  }));

  useEffect(() => {
    const canvas = padRef.current?.getCanvas?.();
    if (!canvas) return;
    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const ratio = Math.max(window.devicePixelRatio || 1, 1);
      canvas.width = parent.clientWidth * ratio;
      canvas.height = 160 * ratio;
      const ctx = canvas.getContext("2d");
      ctx.scale(ratio, ratio);
      canvas.style.width = `${parent.clientWidth}px`;
      canvas.style.height = "160px";
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const sync = () => {
    try {
      const url = padRef.current?.toDataURL("image/png");
      if (url) onChange(url);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="signature-block">
      <SignatureCanvas
        ref={padRef}
        penColor="#0f172a"
        canvasProps={{
          className: "signature-canvas",
          "aria-label": "Draw your signature",
        }}
        onEnd={sync}
      />
      <button
        type="button"
        className="btn-secondary btn-small"
        onClick={() => {
          padRef.current?.clear();
          onChange("");
        }}
      >
        Clear signature
      </button>
    </div>
  );
});
