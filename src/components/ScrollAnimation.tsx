import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const ScrollAnimation: React.FC = () => {
  const parentRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const parent = parentRef.current;

    if (!canvas || !context || !parent) return;

    // Configuration
    const frameCount = 80;
    const frames = {
      currentIndex: 0,
      maxIndex: frameCount,
    };

    const images: HTMLImageElement[] = [];
    let imagesLoaded = 0;

    // --- RESPONSIVE RENDER FUNCTION ---
    const render = (index: number) => {
      if (index >= 0 && index <= frames.maxIndex) {
        const img = images[index];
        if (!img) return;

        // 1. Get the exact size of the browser viewport
        const width = window.innerWidth;
        const height = window.innerHeight;

        // 2. Account for High DPI (Retina) screens for crisp quality
        const dpr = window.devicePixelRatio || 1;
        
        // 3. Set the actual resolution of the canvas buffer
        canvas.width = width * dpr;
        canvas.height = height * dpr;

        // 4. Ensure the CSS style matches the viewport (responsive sizing)
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        // 5. Calculate "Object-Fit: Cover" logic
        // We compare the aspect ratio of the canvas vs the image
        const scaleX = canvas.width / img.width;
        const scaleY = canvas.height / img.height;
        // Use the larger scale to ensure the image fills the entire canvas
        const scale = Math.max(scaleX, scaleY);

        const newWidth = img.width * scale;
        const newHeight = img.height * scale;

        // 6. Center the image
        const offsetX = (canvas.width - newWidth) / 2;
        const offsetY = (canvas.height - newHeight) / 2;

        context.clearRect(0, 0, canvas.width, canvas.height);
        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = "high";
        
        // Draw the image onto the high-res buffer
        context.drawImage(img, offsetX, offsetY, newWidth, newHeight);
      }
    };

    // --- PRELOAD IMAGES ---
    const preloadImages = () => {
      for (let i = 1; i <= frameCount; i++) {
        const imageUrl = `/frames/frame_${i.toString().padStart(4, "0")}.jpeg`;
        const img = new Image();
        img.src = imageUrl;
        img.onload = () => {
          imagesLoaded++;
          if (imagesLoaded === frameCount) {
            // Start the animation only after all images are ready
            render(frames.currentIndex);
            initAnimation();
          }
        };
        images[i - 1] = img;
      }
    };

    // --- ANIMATION ---
    const initAnimation = () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: parent,
          start: "top top",
          end: "bottom bottom",
          scrub: 2,
        },
      });

      tl.to(frames, {
        currentIndex: frames.maxIndex - 1,
        onUpdate: () => {
          render(Math.floor(frames.currentIndex));
        },
      });
    };

    // --- RESIZE HANDLER ---
    const handleResize = () => {
      render(Math.floor(frames.currentIndex));
      // Force ScrollTrigger to re-calculate positions on resize
      ScrollTrigger.refresh(); 
    };

    window.addEventListener("resize", handleResize);
    preloadImages();

    return () => {
      window.removeEventListener("resize", handleResize);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="w-full bg-zinc-900">
      {/* h-[700vh] determines the length of the scroll. 
         Increase/Decrease this to make the animation slower/faster.
      */}
      <div ref={parentRef} className="parent relative top-0 left-0 w-full h-[700vh]">
        
        {/* h-[100dvh] is crucial for Mobile Browsers to handle address bars correctly.
           Fallback to h-screen for older browsers.
        */}
        <div className="sticky top-0 left-0 w-full h-screen h-[100dvh] overflow-hidden">
          <canvas ref={canvasRef} className="block w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
};

export default ScrollAnimation;