import { useCallback, useEffect } from "react";

export function useInitialHashScroll() {
  useEffect(() => {
    if (!window.location.hash) return;
    const timer = window.setTimeout(() => {
      document.querySelector(window.location.hash)?.scrollIntoView();
    }, 30);
    return () => window.clearTimeout(timer);
  }, []);
}

export function useScrollToSection(isHomePage) {
  return useCallback(
    (event, sectionId) => {
      if (!isHomePage) return;
      event.preventDefault();
      window.history.pushState(null, "", `/#${sectionId}`);
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    },
    [isHomePage]
  );
}
