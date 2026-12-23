import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { audioManager } from '../../utils/audioManager';
import { ArrowLeftIcon, ArrowRightIcon, HeartLineIcon, PauseIcon, PlayIcon, VolumeIcon } from '../Icons';

const CARD_TILTS = [-1.2, 1.0, -0.8, 1.3, -1.0];

export default function VideoGalleryPage({ data, isActive = true }) {
  const videos = data.videos || [];
  const reasons = data.reasons || [];
  const [currentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [videoError, setVideoError] = useState(false);

  // State untuk kartu notes yang bisa digeser di bawah video
  const [noteIndex, setNoteIndex] = useState(0);
  const [noteDir, setNoteDir] = useState(1);

  const videoRef = useRef(null);
  const activeVideo = videos[currentIndex];
  const totalNotes = reasons.length;
  const noteTilt = CARD_TILTS[noteIndex % CARD_TILTS.length];

  useEffect(() => {
    if (!isActive && videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
  }, [isActive]);

  useEffect(() => {
    setIsPlaying(false);
    setProgress(0);
    setDuration(0);
    setVideoError(false);

    const vid = videoRef.current;
    if (vid) {
      vid.pause();
      vid.currentTime = 0;
      vid.load();
    }
  }, [currentIndex]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid || videoError) return;

    if (vid.paused) {
      audioManager.pauseForVideo();
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    } else {
      vid.pause();
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const handleSeek = (e) => {
    const vid = videoRef.current;
    if (!vid || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    vid.currentTime = ratio * duration;
    setProgress(ratio * 100);
  };

  const formatTime = (sec) => {
    if (!sec || Number.isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const nextNote = () => {
    if (totalNotes === 0) return;
    setNoteDir(1);
    setNoteIndex((prev) => (prev + 1) % totalNotes);
  };

  const prevNote = () => {
    if (totalNotes === 0) return;
    setNoteDir(-1);
    setNoteIndex((prev) => (prev - 1 + totalNotes) % totalNotes);
  };

  const handleNoteDragEnd = (_, info) => {
    if (info.offset.x < -38) {
      nextNote();
    } else if (info.offset.x > 38) {
      prevNote();
    }
  };

  return (
    <div className="relative flex h-full flex-col justify-between px-5 pb-4 pt-13" style={{ paddingTop: '52px' }}>
      {/* ZONA ATAS: Header Bab II Diperbesar */}
      <div className="relative z-10 shrink-0 text-center">
        <h2 className="font-serif text-[27px] font-semibold leading-tight text-ink">
          {data.title}
        </h2>
        <p className="mt-1 font-body text-[14px] text-ink-soft">
          {data.intro}
        </p>
      </div>

      {/* ZONA TENGAH: 3 LOVE MERAH + VIDEO + NOTES DENGAN JARAK TERKONTROL */}
      <div className="relative z-10 my-auto flex w-full flex-col items-center">
        {/* 3 Love Merah Diperbesar di Atas Video */}
        <div className="mb-2.5 flex items-center justify-center gap-2.5 text-[#D63646]" aria-hidden="true">
          <HeartLineIcon className="h-5 w-5 -rotate-12" filled />
          <HeartLineIcon className="h-6 w-6" filled />
          <HeartLineIcon className="h-5 w-5 rotate-12" filled />
        </div>

        {activeVideo && (
          <div className="relative w-full max-w-[318px] rounded-2xl border border-accent-maroon/20 bg-[#FFF9FA]/95 p-2.5 shadow-polaroid backdrop-blur-sm">
            <div
              aria-hidden="true"
              className="washi-tape pointer-events-none absolute -top-2 left-1/2 h-3.5 w-14 -translate-x-1/2 -rotate-1 rounded-[1px]"
            />

            <div className="mb-1.5 flex items-center justify-between px-1">
              <span className="inline-flex items-center gap-1 font-sans text-[9.5px] font-semibold uppercase tracking-[0.15em] text-accent-maroon">
                <HeartLineIcon className="h-2.5 w-2.5" filled />
                <span>{activeVideo.title}</span>
              </span>
            </div>

            <div
              onClick={togglePlay}
              className="relative aspect-square w-full cursor-pointer overflow-hidden rounded-xl border border-accent-maroon/15 bg-[#2B141D]"
            >
              {!videoError ? (
                <video
                  ref={videoRef}
                  src={activeVideo.src}
                  poster={activeVideo.poster}
                  playsInline
                  webkit-playsinline="true"
                  preload="metadata"
                  muted={isMuted}
                  onPlay={() => {
                    setIsPlaying(true);
                    audioManager.pauseForVideo();
                  }}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => {
                    setIsPlaying(false);
                    setProgress(100);
                  }}
                  onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
                  onTimeUpdate={(e) => {
                    const vid = e.currentTarget;
                    if (vid.duration) {
                      setProgress((vid.currentTime / vid.duration) * 100);
                    }
                  }}
                  onError={() => {
                    setVideoError(true);
                    setIsPlaying(false);
                  }}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#492130] to-[#2F151F] px-4 text-center text-[#FCEEF0]">
                  <HeartLineIcon className="mb-1.5 h-6 w-6 text-[#F3B5C1]" filled />
                  <span className="font-serif text-sm italic">Video Kenangan</span>
                  <span className="mt-1 break-all font-sans text-[9px] text-[#E6C5CC]">
                    {activeVideo.src}
                  </span>
                </div>
              )}

              {!isPlaying && !videoError && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/15">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/75 bg-accent-maroon/90 text-[#FFF9FA] shadow-lg backdrop-blur-sm">
                    <PlayIcon className="h-5 w-5 translate-x-[1px]" />
                  </div>
                </div>
              )}
            </div>

            {/* Kontrol Video */}
            <div className="mt-2 flex items-center gap-2 px-0.5">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Jeda video' : 'Putar video'}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-maroon text-[#FFF9FA] shadow-sm active:scale-95"
              >
                {isPlaying ? (
                  <PauseIcon className="h-3 w-3" />
                ) : (
                  <PlayIcon className="h-3 w-3 translate-x-[0.5px]" />
                )}
              </button>

              <div
                onClick={handleSeek}
                className="relative flex h-4 flex-1 cursor-pointer items-center"
              >
                <div className="h-[3px] w-full overflow-hidden rounded-full bg-accent-maroon/15">
                  <div
                    className="h-full bg-accent-maroon transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <span className="shrink-0 font-sans text-[9.5px] tabular-nums text-ink-soft">
                {formatTime(duration)}
              </span>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Nyalakan suara video' : 'Bisukan video'}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-accent-maroon/20 bg-paper-blush/70 text-accent-maroon active:scale-95"
              >
                <VolumeIcon muted={isMuted} className="h-3 w-3" />
              </button>
            </div>
          </div>
        )}
        {/* NOTES DI BAWAH VIDEO DENGAN JARAK PAS (mt-4) */}
        {totalNotes > 0 && (
          <div className="mt-4 flex w-full max-w-[306px] flex-col items-center">
            <h3 className="mb-2.5 text-center font-serif text-[17.5px] font-semibold leading-tight text-accent-maroon">
              {data.notesTitle || 'Hal kecil yang aku suka dari kamu'}
            </h3>

            <div className="relative w-full">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-y-1.5 rotate-[1.8deg] rounded-xl border border-ink/10 bg-[#FAF0F2] shadow-sm"
              />

              <AnimatePresence mode="wait" custom={noteDir}>
                <motion.div
                  key={noteIndex}
                  custom={noteDir}
                  initial={{
                    opacity: 0,
                    x: noteDir > 0 ? 32 : -32,
                    rotate: noteTilt + (noteDir > 0 ? 1.5 : -1.5),
                  }}
                  animate={{ opacity: 1, x: 0, rotate: noteTilt }}
                  exit={{
                    opacity: 0,
                    x: noteDir > 0 ? -32 : 32,
                    rotate: noteTilt - (noteDir > 0 ? 1.5 : -1.5),
                  }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  drag="x"
                  dragDirectionLock
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.22}
                  onDragEnd={handleNoteDragEnd}
                  onClick={nextNote}
                  style={{ touchAction: 'pan-y' }}
                  className="ruled-paper relative flex min-h-[106px] cursor-pointer flex-col justify-between rounded-xl border border-accent-maroon/18 bg-[#FFFDF9] px-3.5 py-3 shadow-paper"
                >
                  <div
                    aria-hidden="true"
                    className="washi-tape pointer-events-none absolute -top-1.5 right-5 h-3.5 w-11 rotate-[5deg]"
                  />

                  <div className="flex items-center justify-between border-b border-accent-maroon/10 pb-1">
                    <span className="font-sans text-[9px] font-semibold uppercase tracking-[0.16em] text-accent-maroon">
                      Catatan #{String(noteIndex + 1).padStart(2, '0')}
                    </span>
                    <HeartLineIcon className="h-3.5 w-3.5 text-accent-maroon" filled />
                  </div>

                  <div className="my-auto py-1.5">
                    <p className="font-body text-[13px] leading-[1.52] text-ink">
                      {reasons[noteIndex]}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-hand text-[15px] text-ink-muted">
                      Ketuk atau geser
                    </span>
                    <span className="font-sans text-[9.5px] font-medium text-ink-soft">
                      {noteIndex + 1}/{totalNotes}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {totalNotes > 1 && (
              <div className="mt-2.5 flex items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={prevNote}
                  aria-label="Catatan sebelumnya"
                  className="flex h-6 w-6 items-center justify-center rounded-full border border-accent-maroon/20 bg-[#FFF9FA]/90 text-accent-maroon active:scale-95"
                >
                  <ArrowLeftIcon className="h-2.5 w-2.5" />
                </button>

                <div className="flex items-center gap-1.5">
                  {reasons.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`Pilih catatan ${idx + 1}`}
                      onClick={() => {
                        setNoteDir(idx > noteIndex ? 1 : -1);
                        setNoteIndex(idx);
                      }}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === noteIndex ? 'w-3.5 bg-accent-maroon' : 'w-1.5 bg-accent-maroon/25'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={nextNote}
                  aria-label="Catatan berikutnya"
                  className="flex h-6 w-6 items-center justify-center rounded-full border border-accent-maroon/20 bg-[#FFF9FA]/90 text-accent-maroon active:scale-95"
                >
                  <ArrowRightIcon className="h-2.5 w-2.5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ZONA BAWAH: PETUNJUK GESER */}
      <div className="relative z-10 flex shrink-0 justify-center">
        <span className="rounded-full bg-[#FFF8F9]/85 px-3.5 py-0.5 font-hand text-[16px] text-accent-maroon shadow-sm">
          Geser ke bawah buat Tiup Lilin ↓
        </span>
      </div>
    </div>
  );
}
