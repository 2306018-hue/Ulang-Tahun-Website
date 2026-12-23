import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeftIcon, ArrowRightIcon, HeartLineIcon } from '../Icons';
import { BotanicalSprig } from '../RomanticDecor';

const CARD_TILTS = [-1.5, 1.2, -0.8, 1.6, -1.1];

export default function ReasonsCardsPage({ data }) {
  const reasons = data.reasons || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const total = reasons.length;
  const tilt = CARD_TILTS[currentIndex % CARD_TILTS.length];

  const goNext = () => {
    if (total === 0) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const goPrev = () => {
    if (total === 0) return;
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -42) {
      goNext();
    } else if (info.offset.x > 42) {
      goPrev();
    }
  };

  return (
    <div className="relative flex h-full flex-col justify-between px-6 pb-5 pt-16">
      <BotanicalSprig className="pointer-events-none absolute -left-4 bottom-12 h-24 w-24 rotate-180 text-accent-rose/25" />

      {/* Header Bab */}
      <div className="relative z-10 shrink-0 text-center">
        <h2 className="font-serif text-[25px] font-semibold leading-tight text-ink">
          {data.title}
        </h2>
        <p className="mx-auto mt-1.5 max-w-[300px] font-body text-[12.5px] leading-relaxed text-ink-soft">
          {data.intro}
        </p>
      </div>

      {/* Tumpukan Kartu Catatan Cinta */}
      <div className="relative z-10 my-auto flex flex-1 flex-col items-center justify-center">
        {total === 0 ? (
          <p className="font-body text-sm italic text-ink-muted">
            Belum ada catatan di storyData.js
          </p>
        ) : (
          <div className="relative w-full max-w-[290px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 translate-y-2.5 rotate-[2.6deg] rounded-sm border border-ink/10 bg-[#F8EFE2] shadow-sm"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 translate-y-1 -rotate-[1.8deg] rounded-sm border border-ink/10 bg-[#FCF7EE] shadow-sm"
            />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                initial={{
                  opacity: 0,
                  x: direction > 0 ? 48 : -48,
                  rotate: tilt + (direction > 0 ? 2 : -2),
                }}
                animate={{ opacity: 1, x: 0, rotate: tilt }}
                exit={{
                  opacity: 0,
                  x: direction > 0 ? -48 : 48,
                  rotate: tilt - (direction > 0 ? 2 : -2),
                }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                drag="x"
                dragDirectionLock
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={handleDragEnd}
                onClick={goNext}
                style={{ touchAction: 'pan-y' }}
                className="ruled-paper relative flex min-h-[255px] cursor-pointer flex-col justify-between rounded-sm border border-ink/15 bg-[#FFFDF8] p-6 shadow-polaroid"
              >
                <div
                  aria-hidden="true"
                  className="washi-tape pointer-events-none absolute -top-2.5 right-6 h-4 w-14 rotate-[6deg]"
                />

                <div className="flex items-center justify-between border-b border-ink/10 pb-2.5">
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-maroon">
                    Catatan #{String(currentIndex + 1).padStart(2, '0')}
                  </span>
                  <HeartLineIcon className="h-4 w-4 text-accent-maroon" filled />
                </div>

                <div className="my-auto py-4">
                  <p className="font-body text-[16.5px] leading-[1.72] text-ink">
                    {reasons[currentIndex]}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="font-hand text-[18px] text-ink-muted">
                    Ketuk atau geser kartu
                  </span>
                  <span className="font-sans text-[11px] font-medium text-ink-soft">
                    {currentIndex + 1} / {total}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Kontrol Navigasi Kartu */}
      {total > 1 ? (
        <div className="relative z-10 flex shrink-0 items-center justify-center gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Kartu sebelumnya"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 bg-paper/90 text-ink active:scale-95"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
          </button>

          <div className="flex items-center gap-1.5">
            {reasons.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Pilih catatan ${idx + 1}`}
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                className={`h-1.5 rounded-full transition-all ${
                  idx === currentIndex ? 'w-4 bg-accent-maroon' : 'w-1.5 bg-ink/20'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Kartu berikutnya"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 bg-paper/90 text-ink active:scale-95"
          >
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <div className="h-4 shrink-0" />
      )}
    </div>
  );
}
