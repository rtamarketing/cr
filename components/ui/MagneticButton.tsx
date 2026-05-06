"use client";

import { useRef, type ReactNode } from "react";

type MagneticButtonProps = {
  children: ReactNode;
  href?: string;
  className?: string;
  strength?: number;
  type?: "button" | "submit";
  onClick?: () => void;
};

export function MagneticButton({
  children,
  href,
  className = "",
  strength = 0.25,
  type = "button",
  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement | null>(null);

  function onMouseMove(e: React.MouseEvent) {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    node.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  }

  function onLeave() {
    const node = ref.current;
    if (!node) return;
    node.style.transform = "translate(0, 0)";
  }

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onMouseMove={onMouseMove}
        onMouseLeave={onLeave}
        className={`inline-block transition-transform duration-300 ease-out will-change-transform ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onMouseMove={onMouseMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      className={`inline-block transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </button>
  );
}

export default MagneticButton;
