import { useEffect, useRef } from "react";

const MAX_TILT = 7; // degrees

// Turns the element slightly toward the mouse
export function useTilt() {
  const ref = useRef(null);

  useEffect(() => {
    const canTilt = window.matchMedia(
      "(hover: hover) and (prefers-reduced-motion: no-preference)"
    );
    const tilt = ({ clientX, clientY }) => {
      if (!canTilt.matches || !ref.current) return;
      const x = (clientX / window.innerWidth) * 2 - 1;
      const y = (clientY / window.innerHeight) * 2 - 1;
      ref.current.style.transform = `rotateX(${-y * MAX_TILT}deg) rotateY(${
        x * MAX_TILT
      }deg)`;
    };
    window.addEventListener("pointermove", tilt);
    return () => window.removeEventListener("pointermove", tilt);
  }, []);

  return ref;
}
