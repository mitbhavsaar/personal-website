import React, { useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

export default function TiltCard({ children, className = "", style = {} }) {
  const cardRef = useRef(null);

  // Normalize cursor position between 0 and 1
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  // Map normalized coordinates to rotation angles (-12 to 12 degrees)
  const rotateX = useSpring(useTransform(y, [0, 1], [12, -12]), { stiffness: 350, damping: 25 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-12, 12]), { stiffness: 350, damping: 25 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: "1000px",
        ...style
      }}
      className={className}
    >
      <div style={{ transform: "translateZ(20px)", transformStyle: "preserve-3d" }} className="w-full h-full flex flex-col justify-between">
        {children}
      </div>
    </motion.div>
  );
}
