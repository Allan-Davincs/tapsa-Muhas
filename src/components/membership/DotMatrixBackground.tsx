"use client";

import React, { useEffect, useRef } from 'react';

const SHEET_URL = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261030_025250_100df7b8-31fd-4614-aa4a-c1b7d5b6b273.png&w=1600&q=85';
const CROPS = { LA: [0, .06, .47, .40], RA: [.53, .06, .47, .40], LB: [0, .55, .47, .40], RB: [.53, .55, .47, .40] } as const;
const LOOP = 20;

export function DotMatrixBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvasElement = canvasRef.current;
    if (!canvasElement) return;
    const contextElement = canvasElement.getContext('2d');
    if (!contextElement) return;
    const canvas: HTMLCanvasElement = canvasElement;
    const visible: CanvasRenderingContext2D = contextElement;
    const image = new Image();
    image.crossOrigin = 'anonymous';
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0, height = 0, cols = 0, rows = 0, step = 7, rowStep = 15, radius = 3;
    let poseA: CanvasRenderingContext2D, poseB: CanvasRenderingContext2D;
    let seeds = new Float32Array(), tiles: Record<string, HTMLCanvasElement> = {};
    let loaded = false, frame = 0, start = performance.now(), lastFrame = 0;
    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
    const fract = (v: number) => v - Math.floor(v);
    const hash = (a: number, b: number) => fract(Math.sin(a * 127.1 + b * 311.7) * 43758.5453);
    const smooth = (a: number, b: number, v: number) => { const x = clamp((v - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
    const mixAt = (t: number, on: number, off: number) => smooth(on, on + 1.6, t) * (1 - smooth(off, off + 1.6, t));

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = rect.width; height = rect.height;
      if (!width || !height) return;
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      visible.setTransform(dpr, 0, 0, dpr, 0, 0);
      step = Math.max(4.8, width / 188); rowStep = step * 1.66; radius = step * .45;
      cols = Math.ceil(width / step); rows = Math.ceil(height / rowStep);
      const a = document.createElement('canvas'), b = document.createElement('canvas');
      a.width = b.width = cols; a.height = b.height = rows;
      poseA = a.getContext('2d', { willReadFrequently: true })!;
      poseB = b.getContext('2d', { willReadFrequently: true })!;
      seeds = new Float32Array(cols * rows);
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) seeds[y * cols + x] = .55 * hash(x, y) + .45 * hash(y * 3.1, 7.7);
      if (loaded && reduceMotion.matches) render(0);
    }

    function drawHand(context: CanvasRenderingContext2D, tile: HTMLCanvasElement, left: boolean, t: number) {
      const portrait = height > width;
      const handW = width * (portrait ? .78 : .51);
      const handH = handW * (.40 * 1520) / (.47 * 2688), centerY = height * (portrait ? (left ? .32 : .66) : .50);
      const angle = 2 * Math.PI * t / LOOP, phase = left ? 0 : Math.PI;
      const reach = (.064 * Math.sin(angle + phase) + .014 * Math.sin(2 * angle + 1.3 + phase)) * width;
      const scale = 1 + .07 * Math.sin(angle + .9 + phase), rotate = (left ? 1 : -1) * .045 * Math.sin(angle + 2.1 + phase);
      const x = left ? reach - width * .045 : width - handW + width * .045 - reach, pivot = left ? x : x + handW;
      context.save(); context.setTransform(cols / width, 0, 0, rows / height, 0, 0);
      context.translate(pivot, centerY); context.rotate(rotate); context.scale(scale, scale); context.translate(-pivot, -centerY);
      context.drawImage(tile, x, centerY - handH / 2, handW, handH); context.restore();
    }

    function render(t: number) {
      if (!loaded || !cols || !rows) return;
      const phase = ((t % LOOP) + LOOP) % LOOP;
      [poseA, poseB].forEach((context) => { context.setTransform(1, 0, 0, 1, 0, 0); context.fillStyle = '#fff'; context.fillRect(0, 0, cols, rows); });
      drawHand(poseA, tiles.LA, true, phase); drawHand(poseA, tiles.RA, false, phase);
      drawHand(poseB, tiles.LB, true, phase); drawHand(poseB, tiles.RB, false, phase);
      const a = poseA.getImageData(0, 0, cols, rows).data, b = poseB.getImageData(0, 0, cols, rows).data;
      const mLeft = mixAt(phase, 6.2, 14.6), mRight = mixAt(phase, 2.4, 10.4), tick = Math.floor(phase * 7);
      visible.clearRect(0, 0, width, height);
      const ink = visible.createLinearGradient(0, height * .2, width, height * .8);
      ink.addColorStop(0, '#80ffd1');
      ink.addColorStop(.52, '#56e8aa');
      ink.addColorStop(1, '#c3f879');
      visible.fillStyle = ink;
      for (let y = 0; y < rows; y++) {
        const shift = hash(y, tick) > .965 ? Math.round((hash(tick, y) - .5) * 8) : 0;
        for (let x = 0; x < cols; x++) {
          const sx = clamp(x - shift, 0, cols - 1), seed = seeds[y * cols + sx], mix = sx < cols / 2 ? mLeft : mRight;
          const chooseB = seed < mix, p = (y * cols + sx) * 4, pixels = chooseB ? b : a;
          let value = clamp((1 - pixels[p] / 255 - .12) / .43, 0, 1);
          if (mix > .001 && mix < .999 && Math.abs(seed - mix) < .12) {
            value *= Math.abs(seed - mix) / .12;
            if (hash(sx + tick, y) <= .4) value *= .3;
          }
          value *= .86 + .14 * Math.sin(phase * 3.2 + seed * 40);
          const cx = Math.abs((x + .5) / cols - .5);
          if (height <= width) value *= smooth(.015, .05, cx);
          let level = 0; for (const stepValue of [.26, .52, .78, 1]) if (value >= stepValue - .13) level = stepValue;
          if (!level) continue;
          visible.beginPath(); visible.arc((x + .5) * step, (y + .5) * rowStep, level === .26 ? radius * .38 : radius * level, 0, Math.PI * 2); visible.fill();
        }
      }
    }

    function animate(now: number) {
      if (reduceMotion.matches) { render(0); return; }
      if (now - lastFrame >= 33) { render((now - start) / 1000); lastFrame = now; }
      frame = requestAnimationFrame(animate);
    }

    image.onload = () => {
      const sw = image.naturalWidth, sh = image.naturalHeight;
      Object.entries(CROPS).forEach(([name, [x, y, w, h]]) => {
        const tile = document.createElement('canvas'), tileW = 420, tileH = Math.round(tileW * (h * sh) / (w * sw));
        tile.width = tileW; tile.height = tileH;
        const context = tile.getContext('2d')!; context.imageSmoothingEnabled = true; context.imageSmoothingQuality = 'high';
        context.drawImage(image, x * sw, y * sh, w * sw, h * sh, 0, 0, tileW, tileH); tiles[name] = tile;
      });
      loaded = true; resize(); frame = requestAnimationFrame(animate);
    };
    image.src = SHEET_URL; resize();
    const observer = new ResizeObserver(resize); observer.observe(canvas);
    const onMotionChange = () => { cancelAnimationFrame(frame); start = performance.now(); if (reduceMotion.matches) render(0); else frame = requestAnimationFrame(animate); };
    reduceMotion.addEventListener('change', onMotionChange);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); reduceMotion.removeEventListener('change', onMotionChange); image.onload = null; };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
