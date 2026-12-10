/**
 * Custom hook for detecting mobile viewport
 * Uses media query to track viewport width changes
 */

import * as React from "react"

const MOBILE_BREAKPOINT = 768;

const MOBILE_QUERY = `(max-width: ${MOBILE_BREAKPOINT - 1}px)`;

export function useIsMobile() {
  // Read the real value on the first render (client-only app), so mobile visitors
  // don't get a desktop render that flips after mount.
  const [isMobile, setIsMobile] = React.useState<boolean>(
    () => typeof window !== "undefined" && window.matchMedia(MOBILE_QUERY).matches
  );

  React.useEffect(() => {
    const mql = window.matchMedia(MOBILE_QUERY);
    const onChange = () => setIsMobile(mql.matches);

    // Resync in case the viewport changed between render and effect
    onChange();

    // Add listener for viewport changes
    mql.addEventListener("change", onChange);
    
    // Cleanup listener on unmount
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return isMobile;
}