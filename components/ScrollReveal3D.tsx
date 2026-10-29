'use client';

import { useEffect, useRef, useState, ReactNode } from 'react';

interface ScrollReveal3DProps {
  children: ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right' | 'flip' | 'zoom' | 'rotate';
  delay?: number;
  duration?: number;
  threshold?: number;
  className?: string;
  style?: React.CSSProperties;
}

export default function ScrollReveal3D({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.7,
  threshold = 0.15,
  className = '',
  style,
}: ScrollReveal3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  const getInitialTransform = () => {
    switch (direction) {
      case 'up':      return 'translateY(60px) rotateX(15deg)';
      case 'down':    return 'translateY(-60px) rotateX(-15deg)';
      case 'left':    return 'translateX(80px) rotateY(-20deg)';
      case 'right':   return 'translateX(-80px) rotateY(20deg)';
      case 'flip':    return 'rotateY(90deg) scale(0.8)';
      case 'zoom':    return 'scale(0.7) rotateX(20deg)';
      case 'rotate':  return 'rotateZ(-15deg) scale(0.85) translateY(40px)';
      default:        return 'translateY(60px) rotateX(15deg)';
    }
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        perspective: '1200px',
        transformStyle: 'preserve-3d',
        transform: visible ? 'none' : getInitialTransform(),
        opacity: visible ? 1 : 0,
        transition: `transform ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, opacity ${duration}s ease ${delay}s`,
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </div>
  );
}
