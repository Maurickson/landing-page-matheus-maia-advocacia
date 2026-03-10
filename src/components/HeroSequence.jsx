import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './HeroSequence.css';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSequence() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);
  const text3Ref = useRef(null);
  const finalContentRef = useRef(null);

  const frameCount = 35;
  // State to hold image sequence
  const images = useRef([]);
  const airpods = { frame: 0 };

  useEffect(() => {
    // 1. Preload Images
    const currentFrame = (index) => 
      `/images/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`;

    for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        images.current.push(img);
    }

    // Wait for the first image to load to draw the initial state
    images.current[0].onload = render;

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");

    // Handle Resize
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        render(); // Re-render on resize
    }
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas(); // Set initial size

    function render() {
        if (!images.current[airpods.frame]) return;
        const img = images.current[airpods.frame];
        
        // Clear canvas
        context.clearRect(0, 0, canvas.width, canvas.height);
        
        // Calculate aspect ratio to cover the screen (like object-fit: cover)
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;

        context.drawImage(img, 0, 0, img.width, img.height,
            centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
    }

    // 2. Setup GSAP ScrollTrigger
    let tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=400%", // 400% height allows for long scroll area to play the sequence
        scrub: 0.5, // 0.5s smoothing effect
        pin: true, 
      }
    });

    // Animate Image Sequence
    tl.to(airpods, {
      frame: frameCount - 1,
      snap: "frame",
      ease: "none",
      duration: 0.9, // Extend duration to finish near the end of the scroll
      onUpdate: render // Render the canvas every time frame updates
    }, 0); // Start at 0 of timeline

    // Animate Texts synchronized with sequence progress (0 to 1)
    
    // Text 1: 0% to 25%
    tl.fromTo(text1Ref.current, 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, duration: 0.1 }, 0.05); // Fade in early
    tl.to(text1Ref.current, 
      { opacity: 0, y: -30, duration: 0.1 }, 0.25); // Fade out at 25%

    // Text 2: 35% to 55%
    tl.fromTo(text2Ref.current, 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, duration: 0.1 }, 0.35);
    tl.to(text2Ref.current, 
      { opacity: 0, y: -30, duration: 0.1 }, 0.55);

    // Text 3: 65% to 85%
    tl.fromTo(text3Ref.current, 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, duration: 0.1 }, 0.65);
    tl.to(text3Ref.current, 
      { opacity: 0, y: -30, duration: 0.1 }, 0.85);

    // Final Content: 90% to 100%
    tl.fromTo(finalContentRef.current, 
      { opacity: 0, scale: 0.9 }, 
      { opacity: 1, scale: 1, duration: 0.1 }, 0.90);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="hero-container">
      <canvas ref={canvasRef} className="hero-canvas" />
      
      <div className="hero-overlays">
        {/* Overlay Texts */}
        <div ref={text1Ref} className="hero-text text-overlay">
          <h2>No meio da incerteza...</h2>
        </div>
        
        <div ref={text2Ref} className="hero-text text-overlay">
          <h2>...a solidez da experiência.</h2>
        </div>
        
        <div ref={text3Ref} className="hero-text text-overlay">
          <h2>...o seu porto seguro.</h2>
        </div>

        {/* Final CTA */}
        <div ref={finalContentRef} className="hero-final text-overlay">
          <h1 className="hero-title">Matheus Maia Advocacia</h1>
          <p className="hero-subtitle">Excelência e Confiança</p>
          <a href="https://wa.me/5583996325752" target="_blank" rel="noreferrer" className="btn-primary" style={{ marginTop: '2rem' }}>
            Fale com um Especialista
          </a>
        </div>
      </div>
    </div>
  );
}
