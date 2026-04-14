import { useState, useEffect } from "react";

export default function WindowSize() {
  const [size, setSize] = useState({
    w: window.innerWidth,
    h: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setSize({ w: window.innerWidth, h: window.innerHeight });
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize); // ← cleanup!
    };
  }, []); // [] = set up once, clean up on unmount

  const getBreakpoint = (w) => {
    if (w < 480) return { label: "xs · Mobile", color: "#e63946" };
    if (w < 768) return { label: "sm · Mobile", color: "#f39c12" };
    if (w < 1024) return { label: "md · Tablet", color: "#2a9d8f" };
    if (w < 1280) return { label: "lg · Laptop", color: "#457b9d" };
    return { label: "xl · Desktop", color: "#6d6875" };
  };

  const bp = getBreakpoint(size.w);

  const s = {
    page: {
      fontFamily: "monospace",
      maxWidth: 480,
      margin: "40px auto",
      padding: "0 24px",
      color: "#111",
    },
    tag: { fontSize: 12, color: "#aaa", marginBottom: 16 },
    dims: {
      fontSize: 56,
      fontWeight: 700,
      letterSpacing: -2,
      margin: "0 0 4px",
      lineHeight: 1,
    },
    unit: { fontSize: 14, color: "#aaa" },
    bpTag: {
      display: "inline-block",
      marginTop: 12,
      fontSize: 12,
      padding: "4px 12px",
      borderRadius: 12,
      background: bp.color + "22",
      color: bp.color,
      fontWeight: 600,
    },
    hint: { fontSize: 12, color: "#bbb", marginTop: 20, lineHeight: 1.6 },
  };

  return (
    <div style={s.page}>
      <p style={s.tag}>Window Resize Tracker</p>
      <div style={s.dims}>
        {size.w} <span style={s.unit}>×</span> {size.h}
      </div>
      <div style={s.bpTag}>{bp.label}</div>
      <p style={s.hint}>
        Resize your browser to see the values update live.
        <br />
        The event listener is cleaned up when this component unmounts.
      </p>
    </div>
  );
}
