'use client';

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    __liquidApp?: {
      dispose?: () => void;
    };
  }
}

export function LiquidEffectAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Create an ID so the injected module can find the canvas element.
    const canvasId = "liquid-canvas-unique";
    canvas.id = canvasId;

    const script = document.createElement("script");
    script.type = "module";
    script.textContent = `
      import LiquidBackground from 'https://cdn.jsdelivr.net/npm/threejs-components@0.0.22/build/backgrounds/liquid1.min.js';

      const canvas = document.getElementById('${canvasId}');
      if (canvas) {
        const app = LiquidBackground(canvas);

        // Generate a smooth, Webflow-style gradient texture on the fly.
        const gradCanvas = document.createElement('canvas');
        gradCanvas.width = 1200;
        gradCanvas.height = 1200;
        const gctx = gradCanvas.getContext('2d');
        if (gctx) {
          const gradient = gctx.createLinearGradient(0, 0, gradCanvas.width, gradCanvas.height);
          gradient.addColorStop(0, '#0ea5e9');   // cyan
          gradient.addColorStop(0.35, '#6366f1'); // indigo
          gradient.addColorStop(0.7, '#14b8a6');  // teal
          gradient.addColorStop(1, '#a855f7');    // violet
          gctx.fillStyle = gradient;
          gctx.fillRect(0, 0, gradCanvas.width, gradCanvas.height);
          app.loadImage(gradCanvas.toDataURL('image/png'));
        }

        app.liquidPlane.material.metalness = 0.8;
        app.liquidPlane.material.roughness = 0.1;
        app.liquidPlane.uniforms.displacementScale.value = 4;
        app.setRain(false);

        window.__liquidApp = app;
      }
    `;

    document.body.appendChild(script);

    return () => {
      if (window.__liquidApp?.dispose) {
        window.__liquidApp.dispose();
      }
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: "100%",
        height: "100%",
        display: "block",
        objectFit: "cover",
      }}
    />
  );
}

