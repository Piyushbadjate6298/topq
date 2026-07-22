import { useEffect } from "react";

export function useClickOutside(ref, onOutside) {
  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!ref.current?.contains(event.target)) onOutside();
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onOutside();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [ref, onOutside]);
}
