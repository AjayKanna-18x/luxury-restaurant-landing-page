import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const [cursorText, setCursorText] = useState('');
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 250, mass: 0.5 };
  const dotX = useSpring(mouseX, { damping: 40, stiffness: 400, mass: 0.3 });
  const dotY = useSpring(mouseY, { damping: 40, stiffness: 400, mass: 0.3 });
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);

    // Set up hover listeners for interactive elements
    const addCursorInteraction = () => {
      const interactiveElements = document.querySelectorAll(
        'a, button, [data-cursor], .cursor-pointer, input, select, textarea, [role="button"]'
      );

      interactiveElements.forEach((el) => {
        const element = el as HTMLElement;
        const text = element.getAttribute('data-cursor-text') || '';

        element.addEventListener('mouseenter', () => {
          setIsHovering(true);
          setCursorText(text);
        });
        element.addEventListener('mouseleave', () => {
          setIsHovering(false);
          setCursorText('');
        });
      });
    };

    // Delay to allow DOM to render
    setTimeout(addCursorInteraction, 1000);

    // Re-run on DOM changes
    const observer = new MutationObserver(addCursorInteraction);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
      observer.disconnect();
    };
  }, [mouseX, mouseY, isVisible]);

  return (
    <>
      {/* Dot */}
      <motion.div
        ref={cursorDotRef}
        className="cursor-dot"
        style={{
          left: dotX,
          top: dotY,
          opacity: isVisible ? 1 : 0,
          width: isHovering ? 6 : isClicking ? 12 : 8,
          height: isHovering ? 6 : isClicking ? 12 : 8,
          background: isHovering ? '#B67C52' : '#B67C52',
        }}
      />

      {/* Ring */}
      <motion.div
        ref={cursorRingRef}
        className="cursor-ring"
        style={{
          left: ringX,
          top: ringY,
          opacity: isVisible ? 1 : 0,
          width: isHovering ? (cursorText ? 80 : 60) : isClicking ? 30 : 40,
          height: isHovering ? (cursorText ? 80 : 60) : isClicking ? 30 : 40,
          borderColor: isHovering ? '#B67C52' : 'rgba(182,124,82,0.6)',
          backgroundColor: isHovering && cursorText ? 'rgba(42,33,28,0.85)' : 'transparent',
          transition: 'width 0.3s ease, height 0.3s ease, background-color 0.3s ease, border-color 0.3s ease',
        }}
      />

      {/* Text label */}
      {cursorText && (
        <motion.div
          className="cursor-label"
          style={{
            left: ringX,
            top: ringY,
            opacity: cursorText && isHovering ? 1 : 0,
            color: '#F8F6F1',
            fontSize: '9px',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 500,
          }}
        >
          {cursorText}
        </motion.div>
      )}
    </>
  );
};

export default CustomCursor;
