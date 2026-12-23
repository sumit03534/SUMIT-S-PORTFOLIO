"use client";

import { useState } from "react";

export default function Flip({ children, className = "" }) {
  const [flipped, setFlipped] = useState(false);

  const toggle = () => setFlipped((f) => !f);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Flip to see details"
      aria-pressed={flipped}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      }}
      className={`group/flip ${flipped ? "flipped" : ""} ${className}`}
    >
      {children}
    </div>
  );
}