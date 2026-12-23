import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MicIcon } from '../Icons';
import { WarmLightMotes } from '../RomanticDecor';

// Koordinat tepat 3 sumbu lilin di public/media/cake-luxury.png
const CANDLE_WICKS = [
  { x: '57.9%', y: '8.3%', delay: 0 },
  { x: '63.0%', y: '9.3%', delay: 0.15 },
  { x: '67.5%', y: '9.2%', delay: 0.08 },
];

const BALLOON_PALETTES = [
  { rim: '#FFE3E9', light: '#F497AC', mid: '#DB5876', deep: '#8B243E' }, // Dusty pink
  { rim: '#FFF6DC', light: '#F9D67A', mid: '#DFA132', deep: '#8D5B0B' }, // Champagne gold
  { rim: '#FFFFFF', light: '#FAF0EC', mid: '#E4C8C0', deep: '#A7847B' }, // Pearl cream
  { rim: '#FFE2DA', light: '#F69A86', mid: '#DF5E49', deep: '#92291A' }, // Coral
  { rim: '#F3EAFF', light: '#CCAFF5', mid: '#946AD4', deep: '#553291' }, // Pastel lavender
  { rim: '#E3EEFF', light: '#A5C5FA', mid: '#638EE0', deep: '#2F539E' }, // Sky blue
  { rim: '#FFE7F0', light: '#F8B0CA', mid: '#D46B92', deep: '#872D52' }, // Rose blush
];

const SPARKLE_COLORS = ['#FFE58F', '#FFB5C5', '#FFFFFF', '#F7A188', '#D1B3FF', '#99C2FF'];

/**
 * Menggambar satu balon 3D glossy lengkap dengan kilau, simpul, dan tali melengkung
 */
function createBalloonSprite(palette, radius) {
  const pad = 16;
  const w = Math.ceil(radius * 2 + pad * 2);
  const h = Math.ceil(radius * 2.45 + 48);
  const off = document.createElement('canvas');
  off.width = w;
  off.height = h;
  const octx = off.getContext('2d');

  const cx = w / 2;
  const cy = pad + radius * 1.12;
  const rx = radius;
  const ry = radius * 1.16;

  // Tali tipis melengkung ke bawah
  octx.beginPath();
  octx.moveTo(cx, cy + ry + 3);
  octx.bezierCurveTo(
    cx - radius * 0.25,
    cy + ry + 18,
    cx + radius * 0.25,
    cy + ry + 32,
    cx - radius * 0.08,
    h - 4
  );
  octx.strokeStyle = 'rgba(255, 240, 244, 0.55)';
  octx.lineWidth = Math.max(1, radius * 0.05);
  octx.stroke();

  // Simpul balon di bawah
  octx.beginPath();
  octx.moveTo(cx - radius * 0.14, cy + ry + 3.5);
  octx.lineTo(cx + radius * 0.14, cy + ry + 3.5);
  octx.lineTo(cx, cy + ry - 1.5);
  octx.closePath();
  octx.fillStyle = palette.deep;
  octx.fill();

  // Badan balon 3D dengan gradasi pencahayaan bola
  const grad = octx.createRadialGradient(
    cx - rx * 0.34,
    cy - ry * 0.36,
    rx * 0.08,
    cx,
    cy,
    ry * 1.06
  );
  grad.addColorStop(0, palette.rim);
  grad.addColorStop(0.28, palette.light);
  grad.addColorStop(0.76, palette.mid);
  grad.addColorStop(1, palette.deep);

  octx.beginPath();
  octx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  octx.fillStyle = grad;
  octx.fill();

  // Kilau specular glossy di lengkungan kiri atas
  octx.save();
  octx.translate(cx - rx * 0.36, cy - ry * 0.36);
  octx.rotate(-0.42);
  octx.beginPath();
  octx.ellipse(0, 0, rx * 0.19, ry * 0.32, 0, 0, Math.PI * 2);
  octx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  octx.fill();
  octx.restore();

  return off;
}

/**
 * Canvas 60fps: Ratusan balon 3D satu-satu naik penuh selayar dari bawah sampai atas
 * + percikan-percikan ulang tahun (sparkle & confetti lembut).
 */
function BalloonsAndSparklesCanvas({ layer = 'front' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId = null;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const width = () => canvas.parentElement?.clientWidth || 390;
    const height = () => canvas.parentElement?.clientHeight || 844;

    // Pre-render sprite balon 3D (hemat CPU/GPU saat menggambar ratusan balon sekaligus)
    const sizeChoices = layer === 'back' ? [14, 18, 22] : [20, 26, 32];
    const sprites = [];
    BALLOON_PALETTES.forEach((pal) => {
      sizeChoices.forEach((rad) => {
        sprites.push(createBalloonSprite(pal, rad));
      });
    });

    const w = width();
    const h = height();

    // Ratusan balon individu tersebar rapat dari bawah hingga melewati atas layar
    const balloonCount = layer === 'back' ? 140 : 110;
    const balloons = Array.from({ length: balloonCount }).map((_, idx) => {
      const sprite = sprites[idx % sprites.length];
      return {
        sprite,
        x: Math.random() * (w + 30) - 15,
        // Mulai langsung dari tepi bawah layar agar cepat mengisi penuh dari bawah sampai ke atas
        y: h + 15 + Math.random() * (h * 0.95),
        speedY: (layer === 'back' ? 2.2 : 3.0) + Math.random() * 2.2,
        swayAmp: 0.35 + Math.random() * 0.75,
        swayFreq: 0.015 + Math.random() * 0.018,
        phase: Math.random() * Math.PI * 2,
        tilt: (Math.random() - 0.5) * 0.22,
        alpha: layer === 'back' ? 0.78 : 0.95,
      };
    });

    // Percikan-percikan ulang tahun (sparkle & confetti warna-warni)
    const sparkles = [];
    const spawnSparkleBurst = (cx, cy, count = 26) => {
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.2 + Math.random() * 4.2;
        sparkles.push({
          isStar: Math.random() > 0.45,
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
          size: 2.2 + Math.random() * 3.2,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.18,
          alpha: 1,
          decay: 0.008 + Math.random() * 0.009,
          gravity: 0.055,
        });
      }
    };

    if (layer === 'front') {
      // Percikan awal saat lilin baru padam
      spawnSparkleBurst(w * 0.24, h * 0.28, 28);
      spawnSparkleBurst(w * 0.76, h * 0.3, 28);
      spawnSparkleBurst(w * 0.5, h * 0.2, 34);
      // Hujan percikan kecil dari atas
      for (let i = 0; i < 45; i += 1) {
        sparkles.push({
          isStar: i % 2 === 0,
          x: Math.random() * w,
          y: -Math.random() * h * 0.5,
          vx: (Math.random() - 0.5) * 1.2,
          vy: 1.4 + Math.random() * 2.2,
          color: SPARKLE_COLORS[i % SPARKLE_COLORS.length],
          size: 2.4 + Math.random() * 2.8,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.12,
          alpha: 0.95,
          decay: 0.0028,
          gravity: 0.015,
        });
      }
    }

    const burstTimer =
      layer === 'front'
        ? setInterval(() => {
            const curW = width();
            const curH = height();
            spawnSparkleBurst(
              curW * (0.16 + Math.random() * 0.68),
              curH * (0.14 + Math.random() * 0.45),
              20
            );
          }, 950)
        : null;

    const tick = () => {
      const curW = width();
      const curH = height();
      ctx.clearRect(0, 0, curW, curH);

      // Update & gambar semua balon 3D
      for (let i = 0; i < balloons.length; i += 1) {
        const b = balloons[i];
        b.y -= b.speedY;
        b.phase += b.swayFreq;
        const drawX = b.x + Math.sin(b.phase) * 16 * b.swayAmp;

        // Loop balon kembali ke bawah layar setelah melewati puncak atas
        if (b.y < -b.sprite.height - 20) {
          b.y = curH + 35 + Math.random() * 140;
          b.x = Math.random() * (curW + 30) - 15;
        }

        ctx.save();
        ctx.globalAlpha = b.alpha;
        ctx.translate(drawX, b.y);
        ctx.rotate(b.tilt + Math.sin(b.phase) * 0.06);
        ctx.drawImage(b.sprite, -b.sprite.width / 2, -b.sprite.height / 2);
        ctx.restore();
      }

      // Update & gambar percikan ulang tahun (bintang kilau & confetti kecil)
      for (let i = sparkles.length - 1; i >= 0; i -= 1) {
        const s = sparkles[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += s.gravity;
        s.vx *= 0.99;
        s.rot += s.vRot;
        s.alpha -= s.decay;

        if (s.alpha <= 0 || s.y > curH + 30) {
          if (layer === 'front' && s.decay < 0.005) {
            // Reset partikel percikan yang turun terus
            s.x = Math.random() * curW;
            s.y = -15;
            s.vy = 1.4 + Math.random() * 2.0;
            s.alpha = 0.95;
          } else {
            sparkles.splice(i, 1);
            continue;
          }
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rot);
        ctx.fillStyle = s.color;

        if (s.isStar) {
          // Percikan bintang kilau 4 sudut
          const r = s.size;
          ctx.beginPath();
          ctx.moveTo(0, -r * 1.4);
          ctx.quadraticCurveTo(0, 0, r * 1.4, 0);
          ctx.quadraticCurveTo(0, 0, 0, r * 1.4);
          ctx.quadraticCurveTo(0, 0, -r * 1.4, 0);
          ctx.quadraticCurveTo(0, 0, 0, -r * 1.4);
          ctx.fill();
        } else {
          ctx.fillRect(-s.size * 0.9, -s.size * 0.5, s.size * 1.8, s.size);
        }
        ctx.restore();
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    window.addEventListener('resize', resize);

    return () => {
      if (burstTimer) clearInterval(burstTimer);
      window.removeEventListener('resize', resize);
      if (animId) cancelAnimationFrame(animId);
    };
  }, [layer]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}

export default function CandlePage({ data, onProceedToLetter }) {
  const [isBlownOut, setIsBlownOut] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [micStatus, setMicStatus] = useState('');

  const holdIntervalRef = useRef(null);
  const micCleanupRef = useRef(null);

  useEffect(() => {
    const img = new Image();
    img.src = '/media/cake-luxury.png';
  }, []);

  const triggerBlowOut = () => {
    setIsBlownOut(true);
    setIsHolding(false);
    setHoldProgress(100);
    if (holdIntervalRef.current) {
      clearInterval(holdIntervalRef.current);
      holdIntervalRef.current = null;
    }
    if (micCleanupRef.current) {
      micCleanupRef.current();
      micCleanupRef.current = null;
    }
    setMicActive(false);
  };

  useEffect(() => {
    return () => {
      if (holdIntervalRef.current) clearInterval(holdIntervalRef.current);
      if (micCleanupRef.current) micCleanupRef.current();
    };
  }, []);

  const startHold = () => {
    if (isBlownOut) return;
    setIsHolding(true);
    if (holdIntervalRef.current) clearInterval(holdIntervalRef.current);

    const startTime = Date.now();
    const targetDuration = 1250;

    holdIntervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, (elapsed / targetDuration) * 100);
      setHoldProgress(pct);
      if (pct >= 100) {
        triggerBlowOut();
      }
    }, 30);
  };

  const stopHold = () => {
    if (isBlownOut) return;
    setIsHolding(false);
    if (holdIntervalRef.current) {
      clearInterval(holdIntervalRef.current);
      holdIntervalRef.current = null;
    }
    setHoldProgress(0);
  };

  const handleToggleMic = async () => {
    if (isBlownOut) return;
    if (micActive && micCleanupRef.current) {
      micCleanupRef.current();
      micCleanupRef.current = null;
      setMicActive(false);
      setMicStatus('');
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicStatus('Mikrofon tidak tersedia, pakai tombol tahan di atas ya.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const buffer = new Uint8Array(analyser.frequencyBinCount);
      let rafId = null;
      let blowFrames = 0;

      setMicActive(true);
      setMicStatus(data.micListeningText);

      const cleanup = () => {
        if (rafId) cancelAnimationFrame(rafId);
        stream.getTracks().forEach((t) => t.stop());
        if (ctx.state !== 'closed') {
          ctx.close().catch(() => {});
        }
      };

      micCleanupRef.current = cleanup;

      const checkBlow = () => {
        analyser.getByteFrequencyData(buffer);
        let sum = 0;
        const limit = Math.min(28, buffer.length);
        for (let i = 0; i < limit; i += 1) {
          sum += buffer[i];
        }
        const avg = sum / limit;

        if (avg > 68) {
          blowFrames += 1;
          setHoldProgress(Math.min(95, blowFrames * 12));
          if (blowFrames >= 8) {
            triggerBlowOut();
            return;
          }
        } else {
          blowFrames = Math.max(0, blowFrames - 0.5);
        }

        rafId = requestAnimationFrame(checkBlow);
      };

      rafId = requestAnimationFrame(checkBlow);
    } catch {
      setMicActive(false);
      setMicStatus('Izin mikrofon tidak aktif. Pakai tombol tahan saja ya.');
    }
  };

  return (
    <div className="relative flex h-full flex-col items-center justify-between overflow-hidden bg-[#2B141D] px-5 pb-5 pt-14 text-center text-[#FCEEF0]">
      <WarmLightMotes gold={false} />

      {/* RATUSAN BALON 3D SATU-SATU (LAPIS BELAKANG KUE) */}
      {isBlownOut && (
        <div className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
          <BalloonsAndSparklesCanvas layer="back" />
        </div>
      )}

      {/* Judul & Instruksi */}
      <div
        className={`relative z-30 shrink-0 transition-all duration-500 ${
          isBlownOut
            ? 'rounded-2xl border border-[#FAD7DE]/20 bg-[#2B141D]/65 px-4 py-2 backdrop-blur-sm'
            : ''
        }`}
      >
        <h2 className="font-serif text-[26px] font-semibold leading-tight text-[#FFF5F7]">
          {isBlownOut ? data.wishGrantedTitle : data.title}
        </h2>
        <p className="mx-auto mt-1 max-w-[300px] font-body text-[12.5px] leading-relaxed text-[#E9CFD5]">
          {isBlownOut ? data.wishGrantedText : data.instruction}
        </p>
      </div>

      {/* KUE ULANG TAHUN MEWAH TRANSPARAN + 2 BONEKA GURITA + 3 API LILIN */}
      <div className="relative z-10 my-auto flex w-full items-center justify-center">
        <div className="relative inline-block max-w-[330px]">
          {!isBlownOut && (
            <motion.div
              animate={{
                opacity: isHolding ? [0.35, 0.2, 0.4] : [0.55, 0.85, 0.55],
                scale: isHolding ? 0.85 : [1, 1.1, 1],
              }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ left: '62.5%', top: '6%' }}
              className="pointer-events-none absolute h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFBD59]/35 blur-2xl"
            />
          )}

          <motion.div
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="relative inline-block"
          >
            <img
              src="/media/cake-luxury.png"
              alt="Kue ulang tahun mewah dengan boneka gurita pink"
              style={{
                filter: 'drop-shadow(0 18px 28px rgba(15, 4, 8, 0.52))',
              }}
              className="block max-h-[49dvh] w-auto max-w-full object-contain"
              draggable={false}
            />

            {CANDLE_WICKS.map((wick, idx) => (
              <div
                key={idx}
                style={{ left: wick.x, top: wick.y }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-full"
              >
                {!isBlownOut ? (
                  <motion.svg
                    width="22"
                    height="32"
                    viewBox="0 0 24 34"
                    className="overflow-visible"
                    animate={
                      isHolding
                        ? {
                            scaleX: [1, 0.72, 1.12, 0.75],
                            scaleY: [1, 0.78, 0.88, 0.7],
                            x: [0, -3, 3, -2],
                          }
                        : {
                            scaleX: [1, 0.92, 1.06, 1],
                            scaleY: [1, 1.08, 0.95, 1],
                          }
                    }
                    transition={{
                      duration: isHolding ? 0.2 : 1.1,
                      delay: wick.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    style={{ transformOrigin: '12px 32px' }}
                  >
                    <circle cx="12" cy="22" r="11" fill="#FFB347" opacity="0.28" />
                    <path
                      d="M12 4 C18 14, 19 25, 12 31 C5 25, 6 14, 12 4 Z"
                      fill="#FF9F2E"
                      opacity="0.92"
                    />
                    <path
                      d="M12 12 C15.5 18, 16 25, 12 29.5 C8 25, 8.5 18, 12 12 Z"
                      fill="#FFF6D6"
                    />
                  </motion.svg>
                ) : (
                  <svg width="24" height="44" viewBox="0 0 24 44" className="overflow-visible">
                    <motion.path
                      d="M12 42 C7 31, 17 22, 10 11 C7 6, 14 2, 11 0"
                      fill="none"
                      stroke="#E9CFD5"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0.75, y: 0 }}
                      animate={{ pathLength: 1, opacity: [0.75, 0.4, 0], y: -14 }}
                      transition={{
                        duration: 2.5,
                        delay: wick.delay,
                        repeat: Infinity,
                        ease: 'easeOut',
                      }}
                    />
                  </svg>
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* RATUSAN BALON 3D + PERCIKAN ULANG TAHUN (LAPIS DEPAN) */}
      {isBlownOut && (
        <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
          <BalloonsAndSparklesCanvas layer="front" />
        </div>
      )}

      {/* Area Interaksi Tiup Lilin */}
      <div className="relative z-30 w-full max-w-[275px] shrink-0">
        <AnimatePresence mode="wait">
          {!isBlownOut ? (
            <motion.div
              key="blow-controls"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: 6 }}
              className="flex flex-col items-center gap-2"
            >
              <button
                type="button"
                onPointerDown={startHold}
                onPointerUp={stopHold}
                onPointerLeave={stopHold}
                onPointerCancel={stopHold}
                className="relative w-full select-none overflow-hidden rounded-full border border-[#E6A9B6]/60 bg-[#4A202E] px-5 py-3 font-sans text-xs font-medium tracking-wide text-[#FFF5F7] shadow-md active:scale-[0.98]"
              >
                <span
                  className="pointer-events-none absolute inset-y-0 left-0 bg-[#C47687]/45 transition-all duration-75"
                  style={{ width: `${holdProgress}%` }}
                />
                <span className="relative z-10">
                  {isHolding ? 'Terus tahan sebentar...' : data.holdButtonText}
                </span>
              </button>

              <button
                type="button"
                onClick={handleToggleMic}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-sans text-[11px] transition-colors ${
                  micActive
                    ? 'bg-[#E6A9B6]/20 text-[#FAD7DE]'
                    : 'text-[#DFC2C9] hover:text-[#FFF5F7]'
                }`}
              >
                <MicIcon className="h-3.5 w-3.5" />
                <span>{micActive ? 'Matikan mikrofon' : data.micButtonText}</span>
              </button>

              {micStatus && (
                <p className="font-sans text-[10.5px] text-[#E9CFD5]">
                  {micStatus}
                </p>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="wish-done"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
            >
              <button
                type="button"
                onClick={onProceedToLetter}
                className="inline-flex items-center gap-2 rounded-full border border-[#E6A9B6]/65 bg-[#9E4459] px-6 py-2.5 font-sans text-xs font-medium text-[#FFF5F7] shadow-md transition-transform active:scale-95"
              >
                <span>{data.nextButtonText}</span>
                <span>↓</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
