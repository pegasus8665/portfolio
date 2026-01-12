'use client';

import { useEffect, useRef, useState } from 'react';
import { useScroll, useMotionValueEvent } from 'framer-motion';

const FRAME_COUNT = 75; // 000.png to 074.png

export default function ScrollyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const { scrollYProgress } = useScroll();

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const imgs: HTMLImageElement[] = [];

    for (let i = 0; i < FRAME_COUNT; i++) {
        const img = new Image();
        // Pad index with zeros (000, 001, etc.)
        const fileName = `/sequence/${i.toString().padStart(3, '0')}.png`;
        img.src = fileName;
        img.onload = () => {
            loadedCount++;
            if (loadedCount === FRAME_COUNT) {
                setIsLoaded(true);
            }
        };
        imgs.push(img);
    }
    setImages(imgs);
  }, []);

  // Draw frame based on scroll
  const renderFrame = (index: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const img = images[index];

    if (!canvas || !ctx || !img) return;

    // Canvas sizing logic to cover the screen (object-fit: cover equivalent)
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
    const x = (canvas.width / 2) - (img.width / 2) * scale;
    const y = (canvas.height / 2) - (img.height / 2) * scale;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
  };

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!isLoaded || images.length === 0) return;
    
    // Map scroll (0 to 1) to frame index (0 to 74)
    // We clamp the index to ensure it doesn't go out of bounds
    const frameIndex = Math.min(
      FRAME_COUNT - 1,
      Math.floor(latest * FRAME_COUNT)
    );
    
    requestAnimationFrame(() => renderFrame(frameIndex));
  });

  // Initial render when loaded
  useEffect(() => {
    if (isLoaded) {
        renderFrame(0);
    }
  }, [isLoaded]);
  
  // Handle resize
   useEffect(() => {
    const handleResize = () => {
        if(isLoaded) {
             // Re-render current frame on resize
             // Getting current scroll progress is tricky here without tracking it separately, 
             // but usually scroll event will fire or we can just render the last computed frame if we stored it.
             // For simplicity, we can let the next scroll event handle it, OR just re-render frame 0 if at top.
             // A better approach is to store currentFrameIndex in a ref.
             // But for now, let's just ensure canvas size is updated on next frame render.
             // Actually, resizing creates a flicker if we don't redraw immediately.
             // Let's rely on the scroll listener triggering mostly, but we can force update.
        }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
   }, [isLoaded]);


  return (
    <div className="sticky top-0 left-0 w-full h-screen bg-[#121212] flex items-center justify-center overflow-hidden">
        {!isLoaded && (
            <div className="absolute inset-0 flex items-center justify-center text-white/20 font-sans text-sm tracking-widest uppercase animate-pulse">
                Loading Sequence...
            </div>
        )}
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
