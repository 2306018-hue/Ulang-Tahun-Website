import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Howl } from 'howler';
import { audioManager } from '../../utils/audioManager';
import { BookOrnament, HeartLineIcon, PauseIcon, PlayIcon } from '../Icons';
import { BotanicalSprig, PostmarkStamp } from '../RomanticDecor';

export default function LetterPage({ data, isActive = true, onSlideDown }) {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [hasVoiceNote, setHasVoiceNote] = useState(false);
  const [vnPlaying, setVnPlaying] = useState(false);
  const [vnProgress, setVnProgress] = useState(0);
  const [vnDuration, setVnDuration] = useState(0);
  const [vnError, setVnError] = useState(false);

  const vnHowlRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    if (data.voiceNote?.src) {
      audioManager.checkLocalAudioExists(data.voiceNote.src).then((exists) => {
        if (mounted) setHasVoiceNote(exists);
      });
    }
    return () => {
      mounted = false;
    };
  }, [data.voiceNote?.src]);

  useEffect(() => {
    if (!isActive && vnHowlRef.current && vnHowlRef.current.playing()) {
      vnHowlRef.current.pause();
      audioManager.setDucking(false);
    }
  }, [isActive]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (vnHowlRef.current) {
        try {
          vnHowlRef.current.stop();
          vnHowlRef.current.unload();
        } catch {
          // ignore
        }
      }
      audioManager.setDucking(false);
    };
  }, []);

  const updateVnProgress = () => {
    const howl = vnHowlRef.current;
    if (howl && howl.playing()) {
      const seek = howl.seek() || 0;
      const dur = howl.duration() || 1;
      setVnProgress((seek / dur) * 100);
      rafRef.current = requestAnimationFrame(updateVnProgress);
    }
  };

  const toggleVoiceNote = () => {
    if (vnError) return;

    if (!vnHowlRef.current) {
      const howl = new Howl({
        src: [data.voiceNote.src],
        html5: false,
        volume: 1,
        onload: () => {
          setVnDuration(howl.duration() || 0);
        },
        onloaderror: () => {
          setVnError(true);
          setVnPlaying(false);
          audioManager.setDucking(false);
        },
        onplay: () => {
          setVnPlaying(true);
          audioManager.setDucking(true);
          rafRef.current = requestAnimationFrame(updateVnProgress);
        },
        onpause: () => {
          setVnPlaying(false);
          if (rafRef.current) cancelAnimationFrame(rafRef.current);
          audioManager.setDucking(false);
        },
        onend: () => {
          setVnPlaying(false);
          setVnProgress(100);
          if (rafRef.current) cancelAnimationFrame(rafRef.current);
          audioManager.setDucking(false);
        },
      });
      vnHowlRef.current = howl;
      audioManager.voiceNoteHowl = howl;
      howl.play();
      return;
    }

    const howl = vnHowlRef.current;
    if (howl.playing()) {
      howl.pause();
    } else {
      howl.play();
    }
  };

  const formatDuration = (sec) => {
    if (!sec || Number.isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="relative flex h-full flex-col items-center justify-center px-5 pb-6 pt-16">
      <AnimatePresence mode="wait">
        {!isEnvelopeOpen ? (
          /* AMPLOP SURAT CINTA ROMANTIS + SEGEL LILIN */
          <motion.div
            key="closed-envelope"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.95 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex w-full max-w-[312px] flex-col items-center text-center"
          >
            {/* Pengantar kecil di atas amplop */}
            <p className="mb-3 font-serif text-[16px] italic text-accent-maroon">
              Ada satu surat terakhir buat kamu...
            </p>

            <div
              onClick={() => setIsEnvelopeOpen(true)}
              className="relative flex aspect-[4/2.95] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[10px] border border-accent-maroon/25 bg-gradient-to-b from-[#FCEEF1] to-[#F3D8DE] shadow-polaroid transition-transform active:scale-[0.98]"
            >
              {/* Ranting bunga halus terselip di sudut amplop */}
              <BotanicalSprig className="pointer-events-none absolute -left-3 -bottom-3 h-24 w-24 text-accent-rose/35" />

              {/* Stempel pos */}
              <PostmarkStamp
                text="23 DES"
                subtext="AISYAH"
                className="absolute right-3.5 top-3 z-10 h-11 w-11 opacity-65"
              />

              {/* Pita satin tipis horizontal di tengah amplop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-[54%] h-4 -translate-y-1/2 bg-accent-maroon/12"
              />

              {/* Lipatan segitiga amplop dengan garis emas-rose */}
              <svg
                viewBox="0 0 300 220"
                className="pointer-events-none absolute inset-0 h-full w-full"
                preserveAspectRatio="none"
              >
                <polygon
                  points="0,0 150,122 300,0"
                  fill="#F6DFE5"
                  stroke="#D6AAB4"
                  strokeWidth="1.2"
                />
                <polyline
                  points="0,220 112,118"
                  fill="none"
                  stroke="#D6AAB4"
                  strokeWidth="1.1"
                />
                <polyline
                  points="300,220 188,118"
                  fill="none"
                  stroke="#D6AAB4"
                  strokeWidth="1.1"
                />
              </svg>

              {/* Nama penerima di amplop */}
              <span className="relative z-10 mb-1.5 font-hand text-[18px] text-ink-soft">
                Untuk Siti Nur Aisyah
              </span>

              {/* Segel Lilin Hati Timbul */}
              <motion.button
                type="button"
                aria-label="Ketuk segel lilin untuk membuka surat"
                animate={{ scale: [1, 1.07, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 flex h-[62px] w-[62px] items-center justify-center rounded-full border-2 border-[#722637] bg-gradient-to-br from-[#B85269] via-[#9E4459] to-[#74283A] text-[#FFF4F6] shadow-[0_6px_18px_rgba(74,23,36,0.38)]"
              >
                <HeartLineIcon className="h-6 w-6" filled />
              </motion.button>
            </div>

            <p className="mt-5 font-hand text-[21px] text-accent-maroon">
              {data.envelopePrompt}
            </p>
          </motion.div>
        ) : (
          /* LEMBARAN KERTAS SURAT CINTA ROMANTIS + VOICE NOTE */
          <motion.div
            key="open-letter"
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full max-h-full w-full max-w-[342px] flex-col rounded-[18px] border border-accent-maroon/20 bg-[#FFF9FA]/95 p-[6px] shadow-polaroid backdrop-blur-sm"
          >
            {/* Bingkai dalam halus ala kertas surat cinta */}
            <div className="relative flex h-full min-h-0 flex-col overflow-hidden rounded-[13px] border border-accent-rose/25 bg-gradient-to-b from-[#FFFDFE] to-[#FDF2F4] p-4">
              <BotanicalSprig className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 text-accent-rose/20" />

              {/* Kotak Pemutar Voice Note (hanya tampil jika file voice-note.mp3 tersedia) */}
              {hasVoiceNote && (
                <div className="relative z-10 shrink-0 rounded-xl border border-accent-maroon/18 bg-[#F9E8EC]/80 p-2.5 shadow-sm">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={toggleVoiceNote}
                      aria-label={vnPlaying ? 'Jeda voice note' : 'Putar voice note'}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-maroon text-[#FFF9FA] shadow-sm transition-transform active:scale-95"
                    >
                      {vnPlaying ? (
                        <PauseIcon className="h-3.5 w-3.5" />
                      ) : (
                        <PlayIcon className="h-3.5 w-3.5 translate-x-[0.5px]" />
                      )}
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-sans text-[11px] font-medium text-ink">
                          {vnError ? 'File voice-note.mp3 belum ada' : data.voiceNote.label}
                        </span>
                        <div className="flex shrink-0 items-center gap-1.5">
                          {vnPlaying && (
                            <span className="flex items-end gap-[2px]" aria-hidden="true">
                              <span className="h-2 w-[2px] animate-pulse rounded-full bg-accent-maroon" />
                              <span className="h-3 w-[2px] animate-pulse rounded-full bg-accent-maroon delay-75" />
                              <span className="h-1.5 w-[2px] animate-pulse rounded-full bg-accent-maroon delay-150" />
                            </span>
                          )}
                          <span className="font-sans text-[10px] tabular-nums text-ink-muted">
                            {vnDuration ? formatDuration(vnDuration) : data.voiceNote.durationHint}
                          </span>
                        </div>
                      </div>

                      <div className="mt-1.5 h-[3px] w-full overflow-hidden rounded-full bg-accent-maroon/15">
                        <div
                          className="h-full bg-accent-maroon transition-all duration-150"
                          style={{ width: `${vnProgress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Isi Surat dengan garis kertas lembut */}
              <div className="letter-scroll ruled-paper relative z-10 mt-3 flex-1 pr-1.5">
                <div className="mb-2.5 flex items-center justify-between pt-0.5">
                  <p className="font-serif text-[20px] font-semibold italic text-accent-maroon">
                    {data.salutation}
                  </p>
                  <HeartLineIcon className="h-4 w-4 text-accent-rose/70" filled />
                </div>

                <div className="space-y-3.5">
                  {data.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="font-body text-[14px] leading-[1.82] text-ink"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-accent-maroon/15 pt-3.5">
                  <div className="flex items-center gap-2">
                    <BookOrnament className="h-3 w-10 text-accent-rose" />
                    <p className="font-hand text-[20px] text-accent-maroon">
                      {data.closing}
                    </p>
                  </div>

                  {onSlideDown && (
                    <button
                      type="button"
                      onClick={onSlideDown}
                      className="shrink-0 font-hand text-[18px] text-accent-maroon/90 active:opacity-60"
                    >
                      Penutup ↓
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
