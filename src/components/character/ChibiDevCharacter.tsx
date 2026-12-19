'use client';

import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

interface ChibiDevCharacterProps {
  greetingText?: string;
}

export default function ChibiDevCharacter({
  greetingText = "Assalamu'alaikum! Yuk jelajahi karya & pengalaman saya ✨",
}: ChibiDevCharacterProps) {
  const [isBlinking, setIsBlinking] = useState(false);
  const [isWaving, setIsWaving] = useState(false);
  const [bubbleMessage, setBubbleMessage] = useState(greetingText);

  // Spring physics agar gerakan mata & kepala terasa organik dan lembut
  const mouseX = useSpring(0, { stiffness: 120, damping: 18 });
  const mouseY = useSpring(0, { stiffness: 120, damping: 18 });

  // Transformasi posisi pupil mata
  const pupilX = useTransform(mouseX, [-1, 1], [-4.5, 4.5]);
  const pupilY = useTransform(mouseY, [-1, 1], [-3.5, 3.5]);

  // Transformasi kemiringan kepala
  const headRotate = useTransform(mouseX, [-1, 1], [-7, 7]);
  const headY = useTransform(mouseY, [-1, 1], [-3, 3]);

  // Melacak posisi kursor di layar
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const normalizedX = (e.clientX / window.innerWidth) * 2 - 1;
      const normalizedY = (e.clientY / window.innerHeight) * 2 - 1;
      mouseX.set(normalizedX);
      mouseY.set(normalizedY);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Animasi kedipan mata alami setiap 3.8 detik
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 160);
    }, 3800);

    return () => clearInterval(blinkInterval);
  }, []);

  const handleCharacterInteract = () => {
    setIsWaving(true);
    const messages = [
      "Assalamu'alaikum! Senang bertemu denganmu 👋",
      'Spesialis React, Next.js, Flutter & Hardware Testing 💻⚙️',
      'Scroll ke bawah untuk melihat langit berubah ke sunset! 🌅',
      'Klik proyek mana saja untuk lihat galeri dokumentasinya 📸',
    ];
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    setBubbleMessage(randomMsg);

    setTimeout(() => setIsWaving(false), 1600);
  };

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Balon Sapaan Interaktif */}
      <motion.div
        key={bubbleMessage}
        initial={{ opacity: 0, y: 8, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="mb-3 max-w-[260px] rounded-2xl border border-white/60 bg-white/80 px-4 py-2.5 text-center text-xs font-medium text-slate-800 shadow-lg backdrop-blur-md"
      >
        {bubbleMessage}
        <div className="mx-auto -mb-3.5 mt-1.5 h-3 w-3 rotate-45 border-b border-r border-white/60 bg-white/80" />
      </motion.div>

      {/* Karakter Chibi Melayang di Atas Awan Kecil */}
      <motion.button
        type="button"
        onClick={handleCharacterInteract}
        onMouseEnter={() => setIsWaving(true)}
        onMouseLeave={() => setIsWaving(false)}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        whileTap={{ scale: 0.95 }}
        aria-label="Karakter Kartun Interaktif Darell"
        className="group relative cursor-pointer focus:outline-none"
      >
        <svg
          width="240"
          height="260"
          viewBox="0 0 240 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_18px_28px_rgba(15,23,42,0.22)]"
        >
          {/* Awan Tempat Duduk Karakter */}
          <g>
            <ellipse cx="120" cy="232" rx="76" ry="18" fill="#E2EFFC" />
            <circle cx="72" cy="224" r="22" fill="#FFFFFF" />
            <circle cx="104" cy="218" r="28" fill="#FFFFFF" />
            <circle cx="140" cy="220" r="26" fill="#FFFFFF" />
            <circle cx="168" cy="226" r="20" fill="#FFFFFF" />
            <rect x="68" y="216" width="104" height="22" rx="11" fill="#FFFFFF" />
          </g>

          {/* Badan: Baju Koko Modern Biru Langit dengan Aksen Bordir Emas */}
          <g>
            {/* Torso */}
            <path
              d="M78 156C78 142 94 134 120 134C146 134 162 142 162 156L168 206C168 213 162 218 154 218H86C78 218 72 213 72 206L78 156Z"
              fill="#2563EB"
            />
            {/* Kerah Koko / Mandarin Collar */}
            <path
              d="M104 134L120 146L136 134"
              stroke="#FFFFFF"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Plaket Kancing & Ornamen Geometris Islami */}
            <line
              x1="120"
              y1="146"
              x2="120"
              y2="184"
              stroke="#FBBF24"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="120" cy="154" r="2" fill="#FFFFFF" />
            <circle cx="120" cy="164" r="2" fill="#FFFFFF" />
            <circle cx="120" cy="174" r="2" fill="#FFFFFF" />
          </g>

          {/* Tangan Kiri (Melambai Interaktif saat Hover / Klik) */}
          <motion.g
            style={{ originX: '76px', originY: '154px' }}
            animate={
              isWaving
                ? { rotate: [0, -28, 12, -24, 0] }
                : { rotate: [0, -4, 0] }
            }
            transition={{
              duration: isWaving ? 1.1 : 3,
              repeat: isWaving ? 0 : Infinity,
              ease: 'easeInOut',
            }}
          >
            <path
              d="M78 152C62 158 50 148 48 134"
              stroke="#2563EB"
              strokeWidth="15"
              strokeLinecap="round"
            />
            <circle cx="48" cy="131" r="8.5" fill="#FCD5B5" />
          </motion.g>

          {/* Tangan Kanan (Memegang/Mengetik di Laptop) */}
          <g>
            <path
              d="M162 152C175 162 174 178 158 184"
              stroke="#1D4ED8"
              strokeWidth="15"
              strokeLinecap="round"
            />
            <circle cx="155" cy="185" r="8" fill="#FCD5B5" />
          </g>

          {/* Laptop Mini Developer di Pangkuan */}
          <g>
            {/* Alas Laptop */}
            <rect x="82" y="198" width="76" height="7" rx="3.5" fill="#94A3B8" />
            {/* Layar Laptop */}
            <rect
              x="86"
              y="162"
              width="68"
              height="38"
              rx="6"
              fill="#0F172A"
              stroke="#CBD5E1"
              strokeWidth="2.5"
            />
            {/* Logo Awan & Kode Menyala di Punggung Laptop */}
            <circle cx="120" cy="181" r="7" fill="#38BDF8" fillOpacity="0.25" />
            <path
              d="M114 181L118 177M114 181L118 185M126 181L122 177M126 181L122 185"
              stroke="#38BDF8"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>

          {/* Grup Kepala & Peci (Mengikuti Kursor) */}
          <motion.g
            style={{
              rotate: headRotate,
              y: headY,
              originX: '120px',
              originY: '126px',
            }}
          >
            {/* Telinga */}
            <circle cx="74" cy="96" r="9" fill="#F7C49F" />
            <circle cx="166" cy="96" r="9" fill="#F7C49F" />

            {/* Wajah Chibi */}
            <rect x="76" y="48" width="88" height="82" rx="41" fill="#FCD5B5" />

            {/* Rambut Samping Rapi */}
            <path
              d="M76 84C76 64 90 54 120 54C150 54 164 64 164 84C161 72 152 67 120 67C88 67 79 72 76 84Z"
              fill="#1E293B"
            />

            {/* Peci Putih Bersih dengan Garis Emas Minimalis */}
            <path
              d="M80 64C80 42 96 32 120 32C144 32 160 42 160 64C146 60 94 60 80 64Z"
              fill="#FFFFFF"
              stroke="#E2E8F0"
              strokeWidth="1.5"
            />
            <path
              d="M82 59C104 55 136 55 158 59"
              stroke="#F59E0B"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Rona Pipi Lucu */}
            <ellipse cx="92" cy="105" rx="6.5" ry="3.5" fill="#FCA5A5" fillOpacity="0.65" />
            <ellipse cx="148" cy="105" rx="6.5" ry="3.5" fill="#FCA5A5" fillOpacity="0.65" />

            {/* Mata Kiri & Kanan (Berkedip + Mengikuti Kursor) */}
            {isBlinking ? (
              <>
                <path
                  d="M94 94Q102 99 110 94"
                  stroke="#1E293B"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M130 94Q138 99 146 94"
                  stroke="#1E293B"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </>
            ) : (
              <>
                {/* Bola Mata Putih */}
                <circle cx="102" cy="93" r="9.5" fill="#FFFFFF" />
                <circle cx="138" cy="93" r="9.5" fill="#FFFFFF" />

                {/* Pupil Mengikuti Kursor */}
                <motion.g style={{ x: pupilX, y: pupilY }}>
                  <circle cx="102" cy="93" r="5.5" fill="#0F172A" />
                  <circle cx="104" cy="91" r="2" fill="#FFFFFF" />

                  <circle cx="138" cy="93" r="5.5" fill="#0F172A" />
                  <circle cx="140" cy="91" r="2" fill="#FFFFFF" />
                </motion.g>
              </>
            )}

            {/* Kacamata Anak IT */}
            <circle
              cx="102"
              cy="93"
              r="13"
              stroke="#334155"
              strokeWidth="2.5"
              fill="#38BDF8"
              fillOpacity="0.08"
            />
            <circle
              cx="138"
              cy="93"
              r="13"
              stroke="#334155"
              strokeWidth="2.5"
              fill="#38BDF8"
              fillOpacity="0.08"
            />
            <line x1="115" y1="93" x2="125" y2="93" stroke="#334155" strokeWidth="2.5" />

            {/* Alis Ramah */}
            <path
              d="M95 77Q102 74 109 77"
              stroke="#1E293B"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M131 77Q138 74 145 77"
              stroke="#1E293B"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Senyum Ceria */}
            <path
              d="M113 111Q120 118 127 111"
              stroke="#9A3412"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
            />
          </motion.g>
        </svg>

        <span className="mt-1 inline-block rounded-full bg-white/60 px-3 py-0.5 text-[11px] font-medium text-slate-700 backdrop-blur-sm transition group-hover:bg-white/90">
          Klik aku untuk menyapa ✨
        </span>
      </motion.button>
    </div>
  );
}