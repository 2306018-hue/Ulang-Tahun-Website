import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PauseIcon, PlayIcon } from '../Icons';
import { BotanicalSprig, PostmarkStamp, WarmLightMotes } from '../RomanticDecor';
import { audioManager } from '../../utils/audioManager';

export default function VinylMusicPage({ data, onSlideDown }) {
  const [audioState, setAudioState] = useState(audioManager.getState());

  useEffect(() => {
    audioManager.checkLocalAudioExists(data.audio?.src);
    return audioManager.subscribe(setAudioState);
  }, [data.audio?.src]);

  const isThisPlaying = audioState.isPlaying;
  const progressPct =
    audioState.duration > 0
      ? Math.min(100, (audioState.currentTime / audioState.duration) * 100)
      : 0;

  const handlePlayNow = () => {
    if (isThisPlaying) {
      audioManager.togglePlayPause(data.audio);
    } else {
      audioManager.startVinylTrack(data.audio);
    }
  };

  return (
    <div className="relative flex h-full flex-col justify-between px-6 pb-6 pt-16">
      <WarmLightMotes gold={false} />
      <BotanicalSprig className="pointer-events-none absolute -right-4 top-14 h-28 w-28 text-accent-rose/30" />
      <BotanicalSprig className="pointer-events-none absolute -left-4 bottom-12 h-24 w-24 rotate-180 text-accent-rose/25" />

      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[320px] flex-col items-center gap-6">
        {/* Teks ajakan putar lagu di atas */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="px-2 text-center font-hand text-[22px] leading-snug text-accent-maroon"
        >
          “{data.vinylPrompt}”
        </motion.p>

        {/* Roll Piringan Hitam Besar + Jarum Tonearm */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="relative flex flex-col items-center rounded-3xl border border-accent-maroon/20 bg-[#FFF9FA]/92 px-6 pb-6 pt-7 shadow-polaroid backdrop-blur-sm w-full"
        >
          <PostmarkStamp
            text="23 DES"
            subtext="AISYAH"
            className="absolute left-3 top-3 h-11 w-11 opacity-55"
          />

          {/* Disc Piringan Hitam */}
          <div className="relative flex h-[176px] w-[176px] items-center justify-center">
            <motion.div
              animate={isThisPlaying ? { rotate: 360 } : { rotate: 0 }}
              transition={
                isThisPlaying
                  ? { duration: 4.5, repeat: Infinity, ease: 'linear' }
                  : { duration: 0.5, ease: 'easeOut' }
              }
              className="relative flex h-[168px] w-[168px] items-center justify-center rounded-full shadow-lg"
              style={{
                background:
                  'repeating-radial-gradient(circle at center, #1F171A 0px, #1F171A 2.5px, #312429 3.5px, #181114 5px)',
              }}
            >
              {/* Kilau pantulan cahaya piringan */}
              <div
                className="pointer-events-none absolute inset-0 rounded-full opacity-25"
                style={{
                  background:
                    'conic-gradient(from 40deg, transparent 0deg, rgba(255,255,255,0.65) 30deg, transparent 70deg, transparent 210deg, rgba(255,255,255,0.5) 245deg, transparent 285deg)',
                }}
              />
              {/* Label tengah piringan hitam */}
              <div className="relative z-10 flex h-16 w-16 flex-col items-center justify-center rounded-full border-2 border-[#F8E6E9]/45 bg-accent-maroon text-[#FFF9FA] shadow-inner">
                <span className="font-sans text-[8px] font-bold tracking-[0.16em]">
                  23 DES
                </span>
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#FFF9FA]" />
                <span className="mt-1 font-serif text-[8px] italic opacity-90">
                  Aisyah
                </span>
              </div>
            </motion.div>

            {/* Jarum Pemutar Piringan (Tonearm) */}
            <motion.div
              animate={{ rotate: isThisPlaying ? 24 : 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              style={{ transformOrigin: 'top right' }}
              className="pointer-events-none absolute -right-1 top-1 z-20 flex flex-col items-end"
            >
              <div className="h-4 w-4 rounded-full border-2 border-accent-maroon/40 bg-[#E6C5CC] shadow-sm" />
              <div className="-mt-0.5 mr-1.5 h-20 w-[3px] rounded-full bg-[#B48A94]" />
              <div className="-mt-0.5 mr-1 h-2.5 w-2 rotate-12 rounded-sm bg-accent-maroon/80" />
            </motion.div>
          </div>

          {/* Box Info Lagu & Tombol Putar Sekarang */}
          <div className="mt-5 w-full text-center">
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-accent-rose">
              {isThisPlaying ? 'Sedang Diputar' : 'Siap Diputar'}
            </span>
            <h3 className="mt-1 font-serif text-[24px] font-semibold leading-tight text-ink">
              {data.audio.title}
            </h3>
            <p className="mt-0.5 font-sans text-xs text-ink-soft">
              {data.audio.artist}
            </p>

            {/* Progress Bar */}
            <div className="mt-3.5 h-[3.5px] w-full overflow-hidden rounded-full bg-accent-maroon/15">
              <div
                className="h-full bg-accent-maroon transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <button
              type="button"
              onClick={handlePlayNow}
              className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 font-sans text-xs font-medium shadow-sm transition-all active:scale-95 ${
                isThisPlaying
                  ? 'border border-accent-maroon/30 bg-paper-blush text-accent-maroon'
                  : 'bg-accent-maroon text-[#FFF9FA]'
              }`}
            >
              {isThisPlaying ? (
                <>
                  <PauseIcon className="h-3.5 w-3.5" />
                  <span>Sedang Diputar · Jeda</span>
                </>
              ) : (
                <>
                  <PlayIcon className="h-3.5 w-3.5 translate-x-[0.5px]" />
                  <span>Putar Sekarang</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Petunjuk Geser ke Bawah ke Ucapan */}
      <div className="relative z-10 flex justify-center pb-1">
        <button
          type="button"
          onClick={onSlideDown}
          className="inline-flex flex-col items-center gap-1 text-accent-maroon/85 active:opacity-60"
        >
          <span className="font-hand text-[19px]">Geser ke bawah buat baca</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="font-sans text-xs"
          >
            ↓
          </motion.span>
        </button>
      </div>
    </div>
  );
}
