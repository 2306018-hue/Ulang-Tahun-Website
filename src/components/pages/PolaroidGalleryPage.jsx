import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon, FlipIcon, GridIcon, HeartLineIcon } from '../Icons';
import { BotanicalSprig, PostmarkStamp } from '../RomanticDecor';

const POLAROID_TILTS = [-2, 1.4, -1.2, 1.8, -0.8];

function PolaroidImage({ src, alt }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setFailed(false);
    setLoaded(false);
  }, [src]);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#FCEEF1] to-[#F5DDE2] px-4 text-center">
        <HeartLineIcon className="mb-2 h-6 w-6 text-accent-rose/60" />
        <span className="font-serif text-sm italic text-ink-soft">
          Kenangan Kita
        </span>
        <span className="mt-1 break-all font-sans text-[10px] text-ink-muted">
          {src}
        </span>
        <span className="mt-2 font-hand text-[17px] text-accent-maroon">
          Taruh foto di public{src}
        </span>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full bg-[#ECE0D1]">
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-[#E7D8C7]" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        draggable={false}
      />
    </div>
  );
}

export default function PolaroidGalleryPage({ data }) {
  const photos = data.photos || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [direction, setDirection] = useState(1);

  const total = photos.length;
  const activePhoto = photos[currentIndex];
  const tilt = POLAROID_TILTS[currentIndex % POLAROID_TILTS.length];

  // Progressive preloading: preload foto aktif + 2 foto berikutnya
  useEffect(() => {
    [currentIndex + 1, currentIndex + 2].forEach((idx) => {
      if (idx < total && photos[idx]?.src) {
        const img = new Image();
        img.src = photos[idx].src;
      }
    });
  }, [currentIndex, photos, total]);

  const goTo = (nextIdx, dir) => {
    if (nextIdx < 0 || nextIdx >= total) return;
    setIsFlipped(false);
    setDirection(dir);
    setCurrentIndex(nextIdx);
  };

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -48 && currentIndex < total - 1) {
      goTo(currentIndex + 1, 1);
    } else if (info.offset.x > 48 && currentIndex > 0) {
      goTo(currentIndex - 1, -1);
    }
  };

  const formatNum = (n) => String(n + 1).padStart(2, '0');
  const formatTotal = (n) => String(n).padStart(2, '0');

  return (
    <div className="relative flex h-full flex-col justify-between px-6 pb-5 pt-16">
      <BotanicalSprig className="pointer-events-none absolute -left-5 top-14 h-24 w-24 rotate-45 text-accent-rose/25" />

      {/* Judul Bab & Pengantar */}
      <div className="relative z-10 shrink-0 text-center">
        <h2 className="font-serif text-[26px] font-semibold leading-tight text-ink">
          {data.title}
        </h2>
        <p className="mx-auto mt-1.5 max-w-[295px] font-body text-[12.5px] leading-relaxed text-ink-soft">
          {data.intro}
        </p>
      </div>

      {/* Area Tumpukan Polaroid Interaktif */}
      <div className="relative z-10 my-auto flex flex-1 flex-col items-center justify-center py-2">
        {total === 0 ? (
          <p className="font-body text-sm italic text-ink-muted">
            Belum ada foto ditambahkan di storyData.js
          </p>
        ) : (
          <div className="relative flex w-full max-w-[274px] items-center justify-center">
            {/* Stempel kecil di sudut belakang */}
            <PostmarkStamp
              text="23 DES"
              subtext="LOVE"
              className="absolute -right-6 -top-5 z-0 h-14 w-14 opacity-60"
            />

            {/* Bayangan tumpukan polaroid di belakang */}
            {currentIndex < total - 1 && (
              <>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 translate-y-2 rotate-[3deg] rounded-[3px] border border-ink/10 bg-[#FAF4EA] shadow-sm"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 translate-y-1 -rotate-[1.8deg] rounded-[3px] border border-ink/10 bg-[#FDF9F2] shadow-sm"
                />
              </>
            )}

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                initial={{
                  opacity: 0,
                  x: direction > 0 ? 45 : -45,
                  rotate: tilt + (direction > 0 ? 2 : -2),
                }}
                animate={{ opacity: 1, x: 0, rotate: tilt }}
                exit={{
                  opacity: 0,
                  x: direction > 0 ? -45 : 45,
                  rotate: tilt - (direction > 0 ? 2 : -2),
                }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                drag="x"
                dragDirectionLock
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={handleDragEnd}
                style={{ touchAction: 'pan-y' }}
                className="perspective-1000 relative w-full cursor-grab active:cursor-grabbing"
              >
                {/* Washi tape tipis */}
                <div
                  aria-hidden="true"
                  className="washi-tape pointer-events-none absolute -top-2.5 left-1/2 z-20 h-5 w-16 -translate-x-1/2 -rotate-2 rounded-[1px]"
                />

                {/* Kartu 3D Flip */}
                <motion.div
                  onClick={() => setIsFlipped((f) => !f)}
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="preserve-3d relative w-full"
                >
                  {/* SISI DEPAN POLAROID */}
                  <div className="backface-hidden rounded-[3px] border border-ink/10 bg-[#FFFDF8] p-3 pb-4 shadow-polaroid">
                    <div className="aspect-[4/4.25] w-full overflow-hidden rounded-[1px] border border-ink/10">
                      <PolaroidImage
                        src={activePhoto.src}
                        alt={activePhoto.caption || `Foto ${currentIndex + 1}`}
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between px-0.5">
                      <span className="truncate font-hand text-[20px] leading-none text-ink">
                        {activePhoto.date}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-paper-blush/80 px-2 py-0.5 font-sans text-[10px] text-accent-maroon">
                        <FlipIcon className="h-2.5 w-2.5" />
                        <span>Ceritanya</span>
                      </span>
                    </div>
                  </div>

                  {/* SISI BELAKANG POLAROID */}
                  <div className="backface-hidden rotate-y-180 ruled-paper absolute inset-0 flex flex-col justify-between rounded-[3px] border border-ink/15 bg-[#FCF6EC] p-5 shadow-polaroid">
                    <div className="flex items-center justify-between border-b border-ink/10 pb-2">
                      <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-maroon">
                        Catatan Foto {formatNum(currentIndex)}
                      </span>
                      <span className="inline-flex items-center gap-1 font-sans text-[10px] text-ink-muted">
                        <FlipIcon className="h-3 w-3" />
                        <span>Foto</span>
                      </span>
                    </div>

                    <div className="my-auto py-3">
                      <p className="font-hand text-[22px] leading-[1.35] text-ink">
                        “{activePhoto.caption}”
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-ink/10 pt-2">
                      <span className="font-hand text-base text-ink-soft">
                        {activePhoto.date}
                      </span>
                      <span className="font-serif text-xs italic text-accent-maroon/80">
                        Kenangan kita
                      </span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Bar Kontrol Foto */}
      {total > 0 && (
        <div className="relative z-20 flex shrink-0 items-center justify-between px-1 pb-1">
          <div className="flex items-center gap-1.5 rounded-full bg-[#FFF9FA]/85 px-2 py-1 shadow-sm backdrop-blur-sm">
            <button
              type="button"
              onClick={() => goTo(currentIndex - 1, -1)}
              disabled={currentIndex === 0}
              aria-label="Foto sebelumnya"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-ink/15 bg-paper text-ink disabled:opacity-30"
            >
              <ArrowLeftIcon className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[44px] text-center font-sans text-[11px] font-medium tracking-wider text-ink-soft">
              {formatNum(currentIndex)} / {formatTotal(total)}
            </span>
            <button
              type="button"
              onClick={() => goTo(currentIndex + 1, 1)}
              disabled={currentIndex === total - 1}
              aria-label="Foto berikutnya"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-ink/15 bg-paper text-ink disabled:opacity-30"
            >
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowGrid(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-accent-maroon/25 bg-[#FFF9FA]/95 px-3 py-1.5 font-sans text-[11px] font-medium text-accent-maroon shadow-sm backdrop-blur-sm active:scale-95"
          >
            <GridIcon className="h-3 w-3" />
            <span>Lihat Semua ({total})</span>
          </button>
        </div>
      )}

      {/* Laci Mini Grid Foto */}
      <AnimatePresence>
        {showGrid && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-end bg-ink/45 backdrop-blur-[1px]"
            onClick={() => setShowGrid(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[76%] w-full flex-col rounded-t-2xl border-t border-ink/15 bg-paper p-4 shadow-2xl"
            >
              <div className="mb-3 flex items-center justify-between border-b border-ink/10 pb-2.5">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-ink">
                    {data.title}
                  </h3>
                  <p className="font-sans text-[11px] text-ink-muted">
                    Pilih foto untuk langsung melihatnya ({total} foto)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGrid(false)}
                  aria-label="Tutup daftar foto"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 text-ink-soft"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>

              <div className="letter-scroll grid grid-cols-3 gap-2.5 pb-2">
                {photos.map((photo, idx) => {
                  const isActive = idx === currentIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        goTo(idx, idx > currentIndex ? 1 : -1);
                        setShowGrid(false);
                      }}
                      className={`relative aspect-square overflow-hidden rounded border p-1 transition-all ${
                        isActive
                          ? 'border-accent-maroon bg-accent-maroon/10 ring-1 ring-accent-maroon'
                          : 'border-ink/15 bg-[#FFFDF8]'
                      }`}
                    >
                      <div className="h-full w-full overflow-hidden rounded-[1px]">
                        <PolaroidImage src={photo.src} alt={`Thumb ${idx + 1}`} />
                      </div>
                      <span className="absolute bottom-1.5 right-1.5 rounded bg-ink/75 px-1.5 py-0.5 font-sans text-[9px] font-medium text-paper">
                        {formatNum(idx)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
