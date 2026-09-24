import { useEffect, useRef, useState } from "react";

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    // Check if device supports touch
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (isTouchDevice) return;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setCursorVisible(true);
    };

    const handleMouseLeave = () => {
      setCursorVisible(false);
    };

    const handleHoverStart = (e) => {
      const target = e.target;
      if (
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("a") ||
        target.closest("button") ||
        target.classList.contains("cursor-pointer")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mouseover", handleHoverStart);

    // Smooth animation loop using requestAnimationFrame (lerp)
    let animationFrameId;
    const animateCursor = () => {
      if (cursorRef.current) {
        const ease = 0.15; // smooth trailing ease factor
        cursorX += (mouseX - cursorX) * ease;
        cursorY += (mouseY - cursorY) * ease;

        const size = isHovering ? 40 : 24;
        cursorRef.current.style.transform = `translate3d(${cursorX - size / 2}px, ${cursorY - size / 2}px, 0)`;
        cursorRef.current.style.width = `${size}px`;
        cursorRef.current.style.height = `${size}px`;
        cursorRef.current.style.backgroundColor = isHovering ? "rgba(234, 179, 8, 0.15)" : "rgba(234, 179, 8, 0)";
      }
      animationFrameId = requestAnimationFrame(animateCursor);
    };
    animateCursor();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mouseover", handleHoverStart);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isHovering]);

  if (!cursorVisible) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed pointer-events-none z-[9999] hidden lg:block rounded-full border-2 border-yellow-500 transition-[width,height,background-color] duration-200 ease-out"
      style={{
        left: 0,
        top: 0,
        transform: "translate3d(-100px, -100px, 0)", // Keep off-screen initially
      }}
    />
  );
};

export default CustomCursor;
