'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function GhibliSkyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const skyGradientRef = useRef<HTMLDivElement>(null);
  const sunOrbRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);
  const farCloudsRef = useRef<HTMLDivElement>(null);
  const midCloudsRef = useRef<HTMLDivElement>(null);
  const nearCloudsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Animasi drifting awan terus-menerus dengan kecepatan parallax berbeda
      gsap.to('.cloud-drift-slow', {
        xPercent: -12,
        duration: 45,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.cloud-drift-medium', {
        xPercent: 15,
        duration: 32,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.cloud-drift-fast', {
        xPercent: -18,
        duration: 24,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // 2. Timeline Scroll: Transisi Langit Biru Siang -> Golden Hour -> Sunset -> Twilight
      const skyTl = gsap.timeline({
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.2,
        },
      });

      // Fase 1 -> 2: Biru Cerah ke Biru Sore Hangat
      skyTl
        .to(
          skyGradientRef.current,
          {
            background:
              'linear-gradient(180deg, #1E6BB8 0%, #5BA4E5 45%, #B8E1FC 85%, #FFF3D6 100%)',
            duration: 1,
          },
          0
        )
        .to(
          sunOrbRef.current,
          {
            top: '38%',
            right: '22%',
            scale: 1.2,
            background:
              'radial-gradient(circle, rgba(255,248,214,0.95) 0%, rgba(255,213,128,0.45) 55%, rgba(255,213,128,0) 75%)',
            duration: 1,
          },
          0
        )
        // Fase 2 -> 3: Golden Hour & Sunset Jingga-Koral
        .to(
          skyGradientRef.current,
          {
            background:
              'linear-gradient(180deg, #2B4C7E 0%, #D96B52 42%, #F5A25D 76%, #FFE08C 100%)',
            duration: 1.2,
          },
          1
        )
        .to(
          sunOrbRef.current,
          {
            top: '62%',
            right: '28%',
            scale: 1.55,
            background:
              'radial-gradient(circle, rgba(255,224,130,0.98) 0%, rgba(255,123,84,0.6) 50%, rgba(255,123,84,0) 78%)',
            duration: 1.2,
          },
          1
        )
        // Fase 3 -> 4: Senja Twilight (Sunset Ungu-Jingga Lembut)
        .to(
          skyGradientRef.current,
          {
            background:
              'linear-gradient(180deg, #17223B 0%, #3E3B6B 40%, #B85D6F 78%, #F4976C 100%)',
            duration: 1,
          },
          2.2
        )
        .to(
          sunOrbRef.current,
          {
            top: '80%',
            right: '32%',
            scale: 1.3,
            opacity: 0.65,
            duration: 1,
          },
          2.2
        )
        .to(
          starsRef.current,
          {
            opacity: 0.85,
            duration: 0.8,
          },
          2.3
        );

      // 3. Parallax vertikal halus pada lapisan awan saat scroll
      gsap.to(farCloudsRef.current, {
        y: -70,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });

      gsap.to(midCloudsRef.current, {
        y: -140,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });

      gsap.to(nearCloudsRef.current, {
        y: -220,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
    >
      {/* Definisi Filter SVG Painterly ala Lukisan Awan Ghibli */}
      <svg className="hidden">
        <defs>
          <filter id="ghibli-cloud-paint" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.014"
              numOctaves="4"
              seed="8"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="28"
              xChannelSelector="R"
              yChannelSelector="G"
              result="displaced"
            />
            <feGaussianBlur in="displaced" stdDeviation="2.5" />
          </filter>

          <linearGradient id="cloud-top-light" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="65%" stopColor="#F4F9FF" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#C9DFF5" stopOpacity="0.78" />
          </linearGradient>

          <linearGradient id="cloud-mid-warm" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.92" />
            <stop offset="60%" stopColor="#FBE7D6" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#D7C3DB" stopOpacity="0.72" />
          </linearGradient>
        </defs>
      </svg>

      {/* Layer 0: Gradasi Langit Dinamis (Default: Biru Cerah Siang) */}
      <div
        ref={skyGradientRef}
        className="absolute inset-0 transition-colors"
        style={{
          background:
            'linear-gradient(180deg, #1A73E8 0%, #56CCF2 48%, #BCE6FF 85%, #FFF8E7 100%)',
        }}
      />

      {/* Layer 1: Bintang Senja (Muncul perlahan saat scroll sampai bagian bawah) */}
      <div ref={starsRef} className="absolute inset-0 opacity-0">
        {[
          { top: '8%', left: '12%', size: 3 },
          { top: '14%', left: '28%', size: 2 },
          { top: '6%', left: '54%', size: 3 },
          { top: '18%', left: '72%', size: 2.5 },
          { top: '11%', left: '86%', size: 3 },
          { top: '24%', left: '18%', size: 2 },
          { top: '22%', left: '63%', size: 2 },
          { top: '29%', left: '91%', size: 2.5 },
        ].map((star, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-white animate-pulse"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              boxShadow: '0 0 8px rgba(255,255,255,0.9)',
            }}
          />
        ))}
      </div>

      {/* Layer 2: Cahaya Matahari / Sunset Orb */}
      <div
        ref={sunOrbRef}
        className="absolute rounded-full blur-md"
        style={{
          top: '14%',
          right: '16%',
          width: '280px',
          height: '280px',
          background:
            'radial-gradient(circle, rgba(255,253,235,0.95) 0%, rgba(255,244,184,0.35) 55%, rgba(255,244,184,0) 75%)',
        }}
      />

      {/* Layer 3: Awan Cumulus Jauh (Ghibli Towering Clouds) */}
      <div ref={farCloudsRef} className="absolute inset-x-0 top-[10%] h-[65vh]">
        <svg
          viewBox="0 0 1440 520"
          className="w-[125%] -ml-[10%] h-full cloud-drift-slow opacity-85"
          preserveAspectRatio="none"
        >
          <g filter="url(#ghibli-cloud-paint)">
            <path
              d="M-80,440 C-40,340 60,310 140,340 C170,240 290,210 360,280 C410,180 560,170 620,265 C690,220 790,255 820,330 C890,270 1010,280 1050,350 C1120,230 1290,210 1360,310 C1430,290 1510,350 1540,440 Z"
              fill="url(#cloud-top-light)"
            />
          </g>
        </svg>
      </div>

      {/* Layer 4: Awan Tengah (Painterly Midground Clouds) */}
      <div ref={midCloudsRef} className="absolute inset-x-0 top-[28%] h-[70vh]">
        <svg
          viewBox="0 0 1440 560"
          className="w-[130%] -ml-[15%] h-full cloud-drift-medium opacity-90"
          preserveAspectRatio="none"
        >
          <g filter="url(#ghibli-cloud-paint)">
            <path
              d="M-100,520 C-50,410 70,390 150,425 C210,310 350,300 420,385 C490,320 610,335 660,410 C740,270 930,255 1010,375 C1090,325 1210,345 1260,420 C1340,370 1460,400 1530,520 Z"
              fill="url(#cloud-mid-warm)"
            />
          </g>
        </svg>
      </div>

      {/* Layer 5: Awan Depan (Foreground Soft Horizon Clouds) */}
      <div ref={nearCloudsRef} className="absolute inset-x-0 bottom-[-12%] h-[48vh]">
        <svg
          viewBox="0 0 1440 420"
          className="w-[125%] -ml-[12%] h-full cloud-drift-fast"
          preserveAspectRatio="none"
        >
          <g filter="url(#ghibli-cloud-paint)">
            <path
              d="M-60,420 L-60,290 C20,230 140,235 210,285 C280,195 440,190 520,275 C600,225 720,235 780,295 C870,190 1050,185 1140,280 C1230,230 1370,245 1490,310 L1490,420 Z"
              fill="#FFFFFF"
              fillOpacity="0.92"
            />
          </g>
        </svg>
      </div>

      {/* Layer 6: Overlay Kontras Halus Agar Teks Selalu Jelas Terbaca */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-950/10 via-transparent to-slate-950/25" />
    </div>
  );
}