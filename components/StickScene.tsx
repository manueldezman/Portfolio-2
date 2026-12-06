"use client";

import { useEffect } from "react";

type StickSceneProps = {
  scene: string;
  play?: "click" | "hover" | "view" | "loop" | "idle";
  className?: string;
  height?: number;
};

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "stick-scene": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        scene?: string;
        play?: string;
      };
    }
  }
}

let loaded: Promise<void> | null = null;

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    if (existing) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(script);
  });
}

function loadScenes(): Promise<void> {
  if (!loaded) {
    loaded = loadScript("/scenes/stick.js").then(() => loadScript("/scenes/blog-scenes.js"));
  }
  return loaded;
}

/** Live stick-figure scene. The runtime and scene definitions load once, on first use. */
export function StickScene({ scene, play = "view", className, height = 230 }: StickSceneProps) {
  useEffect(() => {
    loadScenes().catch(() => {
      // The scene is decorative; a failed load leaves the page usable.
    });
  }, []);

  return (
    <div className={className} style={{ height, backgroundColor: "#fff" }}>
      <stick-scene play={play} scene={scene} style={{ height: "100%" }} />
    </div>
  );
}
