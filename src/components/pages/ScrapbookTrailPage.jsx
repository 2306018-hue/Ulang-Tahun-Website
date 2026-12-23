import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon, HeartLineIcon } from '../Icons';

const ZIGZAG_TILTS = [-2.8, 2.6, -2.4, 2.8, -2.5];

function TrailPhoto({ src, alt }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setFailed(false);
    setLoaded(false);
  }, [src]);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#FCEEF1] to-[#F5DDE2] px-4 text-center">
        <HeartLineIcon className="mb-2 h-6 w-6 text-accent-rose/70" />
        <span className="font-serif text-sm italic text-ink-soft">Foto Kenangan</span>
        <span className="mt-1 break-all font-sans text-[10px] text-ink-muted">{src}</span>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full bg-[#ECE0D1]">
      {!loaded && <div className="absolute inset-0 animate-pulse bg-[#F2DFE3]" />}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover object-center transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        draggable={false}
      />
    </div>
  );
}

/**
 * Bab 1: Runtuyan Foto Besar Zigzag Kiri-Kanan Miring ke Bawah
 * Bisa diklik untuk diperbesar (lightbox romantis penuh + navigasi geser antar foto).
 */
export default function ScrapbookTrailPage({ data }) {
  const photos = data.photos || [];
  const [selectedIndex, setSelectedIndex] = useState(null);

  const selectedPhoto = selectedIndex !== null ? photos[selectedIndex] : null;
  const total = photos.length;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight' && selectedIndex < total - 1) {
        setSelectedIndex((i) => i + 1);
      }
      if (e.key === 'ArrowLeft' && selectedIndex > 0) {
        setSelectedIndex((i) => i - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, total]);

  const handleLightboxDragEnd = (_, info) => {
    if (selectedIndex === null) return;
    if (info.offset.x < -50 && selectedIndex < total - 1) {
      setSelectedIndex(selectedIndex + 1);
    } else if (info.offset.x > 50 && selectedIndex > 0) {
      setSelectedIndex(selectedIndex - 1);
    }
  };

  return (
    <div className="relative flex w-full flex-col px-6 pb-14 pt-16">
      {/* Header Bab 1 */}
      <div className="relative z-10 mb-9 text-center">
        <h2 className="font-serif text-[27px] font-semibold leading-tight text-ink">
          {data.title}
        </h2>
        <p className="mx-auto mt-1.5 max-w-[300px] font-body text-[12.5px] leading-relaxed text-ink-soft">
          {data.intro}
        </p>
        <p className="mt-1.5 font-hand text-[17px] text-accent-maroon/85">
          (Ketuk fotonya kalau mau lihat lebih besar ya)
        </p>
      </div>

      {/* Runtuyan Foto ke Bawah */}
      <div className="relative z-10 mx-auto flex w-full max-w-[348px] flex-col">
        {photos.length > 1 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-14 left-1/2 top-14 -translate-x-1/2 border-l-2 border-dashed border-accent-rose/30"
          />
        )}

        {photos.map((photo, idx) => {
          const isLeft = idx % 2 === 0;
          const tilt = ZIGZAG_TILTS[idx % ZIGZAG_TILTS.length];
          const nextPhoto = photos[idx + 1];
          const spacingClass = nextPhoto?.isPartContinuation ? 'mb-10' : 'mb-16';

          return (
            <motion.article
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex w-full flex-col ${
                isLeft ? 'items-start' : 'items-end'
              } ${idx === photos.length - 1 ? '' : spacingClass}`}
            >
              {photo.partGroup && (
                <div className="mb-4 self-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-maroon/20 bg-[#FFF9FA]/95 px-3.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-maroon shadow-sm">
                    <HeartLineIcon className="h-3 w-3" filled />
                    <span>{photo.partGroup}</span>
                  </span>
                </div>
              )}

              {/* Polaroid Foto Besar (bisa diklik untuk diperbesar) */}
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                style={{ transform: `rotate(${tilt}deg)` }}
                aria-label={`Perbesar foto ${photo.date}`}
                className="group relative w-[84%] max-w-[276px] cursor-zoom-in rounded-[4px] border border-accent-maroon/15 bg-[#FFFDF9] p-3 pb-5 text-left shadow-polaroid transition-transform duration-200 active:scale-[0.98]"
              >
                <div
                  aria-hidden="true"
                  className={`washi-tape pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rounded-[1px] ${
                    isLeft ? '-rotate-3' : 'rotate-3'
                  }`}
                />

                <div className="relative aspect-[3/3.75] w-full overflow-hidden rounded-[2px] border border-ink/10">
                  <TrailPhoto
                    src={photo.src}
                    alt={photo.caption || `Foto ${idx + 1}`}
                  />
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-2 px-0.5">
                  <span className="truncate font-hand text-[20px] leading-none text-accent-maroon">
                    {photo.date}
                  </span>
                  <span className="shrink-0 font-sans text-[10px] font-semibold text-ink-muted">
                    {photo.badge || `#${String(idx + 1).padStart(2, '0')}`}
                  </span>
                </div>
              </button>

              {/* Kartu Kata-Kata di Bawah Foto */}
              <div
                style={{ transform: `rotate(${isLeft ? '0.8deg' : '-0.8deg'})` }}
                className={`relative mt-4 w-[89%] max-w-[298px] rounded-2xl border border-accent-maroon/15 bg-[#FFF9FA]/94 p-4 shadow-paper backdrop-blur-sm ${
                  isLeft ? 'ml-2' : 'mr-2'
                }`}
              >
                <div className="mb-1.5 flex items-center justify-between gap-1.5">
                  <div className="flex items-center gap-1.5">
                    <HeartLineIcon className="h-3.5 w-3.5 shrink-0 text-accent-maroon" filled />
                    <span className="font-sans text-[9.5px] font-semibold uppercase tracking-[0.16em] text-accent-rose">
                      {photo.date}
                    </span>
                  </div>
                  <span className="font-sans text-[9.5px] font-medium text-ink-muted">
                    {photo.badge || `#${idx + 1}`}
                  </span>
                </div>
                <p className="font-hand text-[20px] leading-[1.36] text-ink">
                  {photo.caption}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Penanda lanjut ke Bab II */}
      <div className="relative z-10 mt-14 flex justify-center">
        <span className="rounded-full bg-[#FFF8F9]/90 px-4 py-1.5 font-hand text-[19px] text-accent-maroon shadow-sm">
          Geser terus ke bawah buat Bab II ↓
        </span>
      </div>

      {/* LIGHTBOX FOTO DIPERBESAR */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            key="photo-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#231017]/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{
                paddingTop: 'calc(env(safe-area-inset-top) + 14px)',
                paddingBottom: 'calc(env(safe-area-inset-bottom) + 16px)',
              }}
              className="relative flex h-[100dvh] w-full max-w-[430px] flex-col justify-between px-5"
            >
              {/* Bar Atas Lightbox: Badge Lokasi + Tombol Tutup */}
              <div className="flex shrink-0 items-center justify-between">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FAD7DE]/30 bg-[#3B1925]/80 px-3 py-1 text-[#FCEEF0]">
                  <HeartLineIcon className="h-3 w-3 text-[#F3A8B6]" filled />
                  <span className="font-sans text-[10.5px] font-medium tracking-wide">
                    {selectedPhoto.badge} · {selectedPhoto.date}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Tutup foto"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FAD7DE]/30 bg-[#3B1925]/85 text-[#FFF4F6] shadow-md active:scale-95"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>

              {/* Foto Utama Diperbesar (utuh tanpa terpotong + bisa di-swipe kiri/kanan) */}
              <motion.div
                key={selectedIndex}
                initial={{ opacity: 0.5, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={handleLightboxDragEnd}
                className="my-auto flex min-h-0 flex-1 flex-col items-center justify-center py-3"
              >
                <div className="relative flex max-h-[58dvh] w-auto max-w-full flex-col items-center rounded-2xl border border-[#FAD7DE]/35 bg-[#FFFDF9] p-2.5 shadow-[0_20px_50px_rgba(12,4,8,0.6)]">
                  <img
                    src={selectedPhoto.src}
                    alt={selectedPhoto.caption || selectedPhoto.date}
                    className="max-h-[54dvh] w-auto max-w-full rounded-xl object-contain"
                    draggable={false}
                  />
                </div>

                {/* Kartu Cerita Romantis di Bawah Foto yang Diperbesar */}
                <div className="mt-3.5 w-full max-w-[360px] rounded-2xl border border-[#FAD7DE]/25 bg-[#FFF9FA]/95 px-4 py-3 text-center shadow-lg">
                  <p className="font-hand text-[19.5px] leading-[1.34] text-ink">
                    {selectedPhoto.caption}
                  </p>
                </div>
              </motion.div>

              {/* Bar Bawah Lightbox: Navigasi Foto Sebelumnya / Berikutnya */}
              <div className="flex shrink-0 items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => selectedIndex > 0 && setSelectedIndex(selectedIndex - 1)}
                  disabled={selectedIndex === 0}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#FAD7DE]/30 bg-[#3B1925]/85 px-3.5 py-1.5 font-sans text-xs text-[#FCEEF0] disabled:opacity-30 active:scale-95"
                >
                  <ArrowLeftIcon className="h-3.5 w-3.5" />
                  <span>Sebelumnya</span>
                </button>

                <span className="font-sans text-[11px] font-medium text-[#F3D5DC]">
                  {selectedIndex + 1} / {total}
                </span>

                <button
                  type="button"
                  onClick={() => selectedIndex < total - 1 && setSelectedIndex(selectedIndex + 1)}
                  disabled={selectedIndex === total - 1}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#FAD7DE]/30 bg-[#3B1925]/85 px-3.5 py-1.5 font-sans text-xs text-[#FCEEF0] disabled:opacity-30 active:scale-95"
                >
                  <span>Berikutnya</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
