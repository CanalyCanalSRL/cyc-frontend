import { useEffect, useState } from "react";

const DESKTOP_BREAKPOINT = 1024; // igual que tailwind lg

export const useDesktopMediaQuery = () => {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // esto solo corre en el cliente
    const mql = window.matchMedia(`(min-width: ${DESKTOP_BREAKPOINT}px)`);

    const onChange = (e: MediaQueryListEvent) => {
      setIsDesktop(e.matches);
    };

    // valor inicial
    setIsDesktop(mql.matches);

    // escuchar cambios
    mql.addEventListener("change", onChange);

    return () => {
      mql.removeEventListener("change", onChange);
    };
  }, []);

  return isDesktop;
};
