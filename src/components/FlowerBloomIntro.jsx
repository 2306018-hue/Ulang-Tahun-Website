import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import MiniAudioPlayer from './MiniAudioPlayer';
import { HeartLineIcon } from './Icons';
import {
  Vector3DDaisy,
  Vector3DHydrangea,
  Vector3DLeafCluster,
  Vector3DLily,
  Vector3DPeony,
  Vector3DRose,
  Vector3DSunflower,
} from './Vector3DFlowers';

/**
 * 58 Vector Bunga 3D yang keluar dari tengah layar menuju kamera (z-popout),
 * menyebar memenuhi 100% layar HP (edge-to-edge) lalu langsung lanjut ke slide.
 *
 * `x, y`: posisi akhir dalam % layar
 * `popScale`: seberapa besar bunga keluar mendekati layar (foreground > 1.15)
 * `z`: kedalaman 3D CSS (translateZ)
 * `blur`: kedalaman lensa (depth-of-field) halus untuk bunga terdekat
 */
const BLOOMS_3D = [
  // GELOMBANG 1: Lapisan daun & dasar pengisi penuh layar (mulai dari tengah keluar)
  { type: 'leaf', x: 14, y: 12, size: 195, delay: 0.1, dur: 0.85, rot: -20, popScale: 1.1, z: -60 },
  { type: 'leaf', x: 84, y: 14, size: 195, delay: 0.12, dur: 0.85, rot: 25, popScale: 1.1, z: -60 },
  { type: 'leaf', x: 48, y: 24, size: 195, delay: 0.08, dur: 0.85, rot: 12, popScale: 1.1, z: -60 },
  { type: 'leaf', x: 12, y: 48, size: 205, delay: 0.14, dur: 0.85, rot: -38, popScale: 1.1, z: -60 },
  { type: 'leaf', x: 88, y: 50, size: 205, delay: 0.14, dur: 0.85, rot: 35, popScale: 1.1, z: -60 },
  { type: 'leaf', x: 50, y: 74, size: 205, delay: 0.16, dur: 0.85, rot: -18, popScale: 1.1, z: -60 },
  { type: 'leaf', x: 16, y: 88, size: 195, delay: 0.18, dur: 0.85, rot: 22, popScale: 1.1, z: -60 },
  { type: 'leaf', x: 84, y: 88, size: 195, delay: 0.18, dur: 0.85, rot: -24, popScale: 1.1, z: -60 },

  // GELOMBANG 2: Ring luar penuh menutupi tepi & sudut (edge-to-edge)
  { type: 'peony', variant: 'peach', x: 6, y: 4, size: 185, delay: 0.35, dur: 0.95, rot: -15, popScale: 1.15, z: 20 },
  { type: 'hydrangea', variant: 'blue', x: 46, y: 2, size: 185, delay: 0.38, dur: 0.95, rot: 14, popScale: 1.15, z: 20 },
  { type: 'rose', variant: 'cream', x: 92, y: 5, size: 185, delay: 0.36, dur: 0.95, rot: 20, popScale: 1.15, z: 20 },
  { type: 'sunflower', x: 4, y: 24, size: 175, delay: 0.4, dur: 0.95, rot: -12, popScale: 1.12, z: 30 },
  { type: 'lily', x: 94, y: 24, size: 185, delay: 0.38, dur: 0.95, rot: 24, popScale: 1.14, z: 30 },
  { type: 'rose', variant: 'salmon', x: 8, y: 43, size: 185, delay: 0.42, dur: 0.95, rot: 10, popScale: 1.15, z: 25 },
  { type: 'daisy', variant: 'cream', x: 92, y: 42, size: 165, delay: 0.44, dur: 0.95, rot: -14, popScale: 1.12, z: 25 },
  { type: 'hydrangea', variant: 'lavender', x: 4, y: 62, size: 190, delay: 0.42, dur: 0.95, rot: -18, popScale: 1.14, z: 20 },
  { type: 'peony', variant: 'coral', x: 94, y: 61, size: 190, delay: 0.44, dur: 0.95, rot: 14, popScale: 1.16, z: 20 },
  { type: 'sunflower', x: 8, y: 81, size: 180, delay: 0.48, dur: 0.95, rot: 16, popScale: 1.14, z: 25 },
  { type: 'lily', x: 92, y: 80, size: 180, delay: 0.48, dur: 0.95, rot: -20, popScale: 1.14, z: 25 },
  { type: 'peony', variant: 'rose', x: 14, y: 97, size: 185, delay: 0.5, dur: 0.95, rot: -8, popScale: 1.15, z: 20 },
  { type: 'hydrangea', variant: 'blue', x: 52, y: 96, size: 195, delay: 0.52, dur: 0.95, rot: 18, popScale: 1.15, z: 20 },
  { type: 'rose', variant: 'cream', x: 88, y: 96, size: 185, delay: 0.5, dur: 0.95, rot: 22, popScale: 1.15, z: 20 },

  // GELOMBANG 3: Bunga tengah padat keluar dari inti menuju layar
  { type: 'daisy', variant: 'white', x: 26, y: 12, size: 150, delay: 0.28, dur: 0.9, rot: 10, popScale: 1.12, z: 45 },
  { type: 'peony', variant: 'coral', x: 72, y: 13, size: 175, delay: 0.3, dur: 0.9, rot: -14, popScale: 1.15, z: 45 },
  { type: 'rose', variant: 'pink', x: 52, y: 14, size: 165, delay: 0.26, dur: 0.9, rot: 8, popScale: 1.12, z: 40 },
  { type: 'lily', x: 24, y: 31, size: 170, delay: 0.24, dur: 0.9, rot: -20, popScale: 1.18, z: 55 },
  { type: 'hydrangea', variant: 'lavender', x: 74, y: 31, size: 175, delay: 0.26, dur: 0.9, rot: 14, popScale: 1.15, z: 50 },
  { type: 'sunflower', x: 78, y: 24, size: 150, delay: 0.32, dur: 0.9, rot: -10, popScale: 1.12, z: 45 },
  { type: 'rose', variant: 'cream', x: 24, y: 50, size: 170, delay: 0.22, dur: 0.9, rot: 12, popScale: 1.18, z: 55 },
  { type: 'daisy', variant: 'white', x: 76, y: 49, size: 145, delay: 0.28, dur: 0.9, rot: -16, popScale: 1.15, z: 50 },
  { type: 'peony', variant: 'blush', x: 24, y: 69, size: 175, delay: 0.28, dur: 0.9, rot: 12, popScale: 1.18, z: 55 },
  { type: 'lily', x: 74, y: 69, size: 170, delay: 0.3, dur: 0.9, rot: -18, popScale: 1.16, z: 50 },
  { type: 'daisy', variant: 'white', x: 32, y: 86, size: 150, delay: 0.36, dur: 0.9, rot: -12, popScale: 1.12, z: 45 },
  { type: 'peony', variant: 'coral', x: 68, y: 86, size: 175, delay: 0.38, dur: 0.9, rot: 16, popScale: 1.15, z: 45 },

  // GELOMBANG 4: Bunga Hero yang mekar pertama di tengah & "keluar dari layar" (Z tinggi + rotasi 3D)
  { type: 'hydrangea', variant: 'blue', x: 49, y: 34, size: 175, delay: 0.14, dur: 0.9, rot: 6, popScale: 1.22, z: 80 },
  { type: 'peony', variant: 'peach', x: 36, y: 45, size: 175, delay: 0.1, dur: 0.9, rot: -14, popScale: 1.24, z: 85 },
  { type: 'rose', variant: 'salmon', x: 63, y: 46, size: 175, delay: 0.12, dur: 0.9, rot: 18, popScale: 1.24, z: 85 },
  { type: 'sunflower', x: 49, y: 64, size: 165, delay: 0.16, dur: 0.9, rot: -8, popScale: 1.2, z: 75 },
  { type: 'daisy', variant: 'white', x: 35, y: 58, size: 138, delay: 0.2, dur: 0.9, rot: 14, popScale: 1.18, z: 70 },
  { type: 'daisy', variant: 'cream', x: 65, y: 58, size: 138, delay: 0.22, dur: 0.9, rot: -12, popScale: 1.18, z: 70 },
  { type: 'peony', variant: 'coral', x: 50, y: 50, size: 180, delay: 0.04, dur: 0.95, rot: 4, popScale: 1.28, z: 110 },
  { type: 'rose', variant: 'pink', x: 48, y: 76, size: 170, delay: 0.34, dur: 0.95, rot: -10, popScale: 1.22, z: 85 },
  { type: 'lily', x: 52, y: 21, size: 165, delay: 0.2, dur: 0.95, rot: 10, popScale: 1.22, z: 90 },

  // GELOMBANG 5: Bunga Foreground ekstra dekat kamera (soft-focus bokeh 3D pop-out)
  { type: 'peony', variant: 'blush', x: 18, y: 20, size: 155, delay: 0.65, dur: 1.0, rot: -22, popScale: 1.32, z: 140, blur: 0.8 },
  { type: 'rose', variant: 'pink', x: 82, y: 38, size: 155, delay: 0.7, dur: 1.0, rot: 25, popScale: 1.32, z: 140, blur: 0.8 },
  { type: 'daisy', variant: 'white', x: 58, y: 42, size: 130, delay: 0.72, dur: 1.0, rot: 15, popScale: 1.28, z: 130, blur: 0.5 },
  { type: 'peony', variant: 'rose', x: 28, y: 74, size: 155, delay: 0.76, dur: 1.0, rot: -16, popScale: 1.32, z: 140, blur: 0.8 },
  { type: 'lily', x: 70, y: 78, size: 150, delay: 0.8, dur: 1.0, rot: 18, popScale: 1.3, z: 135, blur: 0.7 },
];

function render3DFlower(item) {
  switch (item.type) {
    case 'peony':
      return <Vector3DPeony size={item.size} variant={item.variant} />;
    case 'rose':
      return <Vector3DRose size={item.size} variant={item.variant} />;
    case 'lily':
      return <Vector3DLily size={item.size} />;
    case 'hydrangea':
      return <Vector3DHydrangea size={item.size} variant={item.variant} />;
    case 'sunflower':
      return <Vector3DSunflower size={item.size} />;
    case 'daisy':
      return <Vector3DDaisy size={item.size} variant={item.variant} />;
    case 'leaf':
      return <Vector3DLeafCluster size={item.size} />;
    default:
      return null;
  }
}

export default function FlowerBloomIntro({ onContinue }) {
  const onContinueRef = useRef(onContinue);
  onContinueRef.current = onContinue;

  // Setelah bunga-bunga 3D mekar penuh se-layar, perlahan memudar menyatu ke tampilan scroll
  useEffect(() => {
    const timer = setTimeout(() => {
      onContinueRef.current();
    }, 2850);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative flex h-[100dvh] w-full items-center justify-center overflow-hidden">
      <div
        onClick={onContinue}
        style={{ perspective: '950px' }}
        className="relative flex h-[100dvh] w-full max-w-[430px] cursor-pointer items-center justify-center overflow-hidden bg-[#F5DFE3]"
      >
        {/* Pemutar musik mini tetap rapi di kanan atas */}
        <div
          className="absolute right-4 top-0 z-40"
          style={{ paddingTop: 'calc(env(safe-area-inset-top) + 12px)' }}
          onClick={(e) => e.stopPropagation()}
        >
          <MiniAudioPlayer />
        </div>

        {/* Amplop kecil pembuka di tengah yang langsung mekar jadi bunga */}
        <motion.div
          initial={{ scale: 0.9, opacity: 1 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="pointer-events-none absolute z-10 flex h-24 w-32 items-center justify-center rounded border border-[#DFB4BD] bg-[#F7E0E4] shadow-md"
        >
          <HeartLineIcon className="h-6 w-6 text-accent-maroon" filled />
        </motion.div>

        {/* Panggung 3D: semua vector bunga berangkat dari pusat (50%, 50%) melesat keluar menuju layar */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ perspective: '900px', transformStyle: 'preserve-3d' }}
        >
          {BLOOMS_3D.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{
                left: '50%',
                top: '50%',
                scale: 0.04,
                opacity: 0,
                rotateX: 42,
                rotateY: idx % 2 === 0 ? -32 : 32,
                rotateZ: item.rot - 40,
                z: -280,
              }}
              animate={{
                left: `${item.x}%`,
                top: `${item.y}%`,
                scale: [0.04, item.popScale, item.popScale * 1.04],
                opacity: 1,
                rotateX: [38, 0, 3],
                rotateY: [idx % 2 === 0 ? -28 : 28, 0, -4],
                rotateZ: [item.rot - 35, item.rot, item.rot + 3],
                z: item.z,
              }}
              transition={{
                left: { duration: item.dur, delay: item.delay, ease: [0.16, 1, 0.3, 1] },
                top: { duration: item.dur, delay: item.delay, ease: [0.16, 1, 0.3, 1] },
                z: { duration: item.dur, delay: item.delay, ease: [0.16, 1, 0.3, 1] },
                opacity: { duration: 0.3, delay: item.delay },
                scale: {
                  duration: 2.6,
                  delay: item.delay,
                  times: [0, 0.38, 1],
                  ease: [0.16, 1, 0.3, 1],
                },
                rotateX: {
                  duration: 2.8,
                  delay: item.delay,
                  times: [0, 0.36, 1],
                  ease: 'easeOut',
                },
                rotateY: {
                  duration: 2.8,
                  delay: item.delay,
                  times: [0, 0.36, 1],
                  ease: 'easeOut',
                },
                rotateZ: {
                  duration: 3.0,
                  delay: item.delay,
                  times: [0, 0.35, 1],
                  ease: 'easeOut',
                },
              }}
              style={{
                transformStyle: 'preserve-3d',
                filter: item.blur ? `blur(${item.blur}px)` : undefined,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              {render3DFlower(item)}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
