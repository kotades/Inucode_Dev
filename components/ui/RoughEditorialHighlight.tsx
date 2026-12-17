"use client";

import { useEffect, useRef } from "react";
import rough from "roughjs";

interface RoughEditorialHighlightProps {
  stroke?: string;
  strokeWidth?: number;
  width?: number;
  height?: number;
  variant?: "underline" | "bracket";
  className?: string;
}

export function RoughEditorialHighlight({
  stroke = "#38bdf8",
  strokeWidth = 2,
  width = 220,
  height = 18,
  variant = "underline",
  className = "",
}: RoughEditorialHighlightProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const rc = rough.svg(svg);
    if (variant === "bracket") {
      const box = rc.rectangle(2, 2, width - 4, height - 4, {
        stroke,
        strokeWidth,
        roughness: 1.2,
        bowing: 1.4,
        seed: 19,
      });
      svg.appendChild(box);
    } else {
      const line1 = rc.line(4, height * 0.48, width - 6, height * 0.42, {
        stroke,
        strokeWidth,
        roughness: 1.15,
        bowing: 1.8,
        seed: 7,
      });
      const line2 = rc.line(18, height * 0.78, width - 28, height * 0.72, {
        stroke,
        strokeWidth: Math.max(1, strokeWidth - 0.5),
        roughness: 1.4,
        bowing: 1.2,
        seed: 14,
      });
      svg.appendChild(line1);
      svg.appendChild(line2);
    }
  }, [stroke, strokeWidth, width, height, variant]);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-visible ${className}`}
    />
  );
}
