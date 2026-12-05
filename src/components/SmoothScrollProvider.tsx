"use client";

import React, { useEffect, useState } from "react";
import { ReactLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [enableDesktopSmooth, setEnableDesktopSmooth] = useState(false);

  useEffect(() => {
    const mqDesktop = window.matchMedia("(min-width: 769px)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: no-preference)");

    const update = () => {
      setEnableDesktopSmooth(mqDesktop.matches && mqMotion.matches);
    };

    update();
    mqDesktop.addEventListener("change", update);
    mqMotion.addEventListener("change", update);

    const tickerUpdate = () => {
      ScrollTrigger.update();
    };
    gsap.ticker.add(tickerUpdate);

    return () => {
      mqDesktop.removeEventListener("change", update);
      mqMotion.removeEventListener("change", update);
      gsap.ticker.remove(tickerUpdate);
    };
  }, []);

  if (!enableDesktopSmooth) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.085,
        smoothWheel: true,
        syncTouch: false,
      }}
    >
      {children}
    </ReactLenis>
  );
}
