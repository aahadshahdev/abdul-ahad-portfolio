"use client";

import dynamic from "next/dynamic";
import React, { Component, type ReactNode, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useWebGLSupport } from "@/hooks/use-webgl-support";
import { HeroBlueprintFallback } from "./hero-blueprint-fallback";

const HeroLatticeScene = dynamic(() => import("./hero-lattice-scene"), {
  ssr: false,
  loading: () => <HeroBlueprintFallback modeLabel="SYS // INITIALIZING" />,
});

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

type HeroLatticeCanvasProps = {
  isFocused: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
};

export function HeroLatticeCanvas({
  isFocused,
  pointerRef,
}: HeroLatticeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();
  const [inViewport, setInViewport] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) {
          setInViewport(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibilityChange = () => {
      setTabVisible(!document.hidden);
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  const shouldRenderFallback = reducedMotion || webglSupported === false;
  const frameloop = inViewport && tabVisible && !reducedMotion ? "always" : "demand";

  return (
    <div ref={containerRef} className="relative h-full w-full">
      {webglSupported === null ? (
        <HeroBlueprintFallback isFocused={isFocused} modeLabel="ARCH // BLUEPRINT" />
      ) : shouldRenderFallback ? (
        <HeroBlueprintFallback
          isFocused={isFocused}
          modeLabel={reducedMotion ? "REDUCED MOTION // 2D" : "WEBGL FALLBACK // 2D"}
        />
      ) : (
        <WebGLErrorBoundary
          fallback={
            <HeroBlueprintFallback
              isFocused={isFocused}
              modeLabel="WEBGL FALLBACK // 2D"
            />
          }
        >
          <HeroLatticeScene
            isFocused={isFocused}
            pointerRef={pointerRef}
            frameloop={frameloop}
          />
        </WebGLErrorBoundary>
      )}
    </div>
  );
}
