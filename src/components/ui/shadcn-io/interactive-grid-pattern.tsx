import { cn } from "@/lib/utils";
import React, { useState } from "react";

interface InteractiveGridPatternProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  width?: number;
  height?: number;
}

export const InteractiveGridPattern = ({
  className,
  width = 40,
  height = 40,
  ...props
}: InteractiveGridPatternProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <svg
      className={cn(
        "absolute inset-0 transition-transform duration-700 ease-in-out cursor-pointer",
        className
      )}
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setIsHovered(false)}
      onMouseLeave={() => setIsHovered(true)}
      style={{
        // perspective(1000px) adds the 3D depth
        // rotateX(45deg) creates the backward lean
        transform: isHovered 
          ? "perspective(1000px) rotateX(45deg) scale(0.95)" 
          : "perspective(1000px) rotateX(0deg) scale(1)",
        transformOrigin: "center center",
      }}
      {...props}
    >
      <defs>
        <pattern
          id="grid"
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
        >
          <path
            d={`M ${width} 0 L 0 0 0 ${height}`}
            fill="none"
            stroke="rgba(148, 163, 184, 0.5)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  );
};