import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { storyData } from './data/storyData';
import { audioManager } from './utils/audioManager';
import BookFrame from './components/BookFrame';
import FlowerBloomIntro from './components/FlowerBloomIntro';
import CoverPage from './components/pages/CoverPage';
import VinylMusicPage from './components/pages/VinylMusicPage';
import PrologPage from './components/pages/PrologPage';
import ScrapbookTrailPage from './components/pages/ScrapbookTrailPage';
import VideoGalleryPage from './components/pages/VideoGalleryPage';
import CandlePage from './components/pages/CandlePage';
import LetterPage from './components/pages/LetterPage';
import BackCoverPage from './components/pages/BackCoverPage';

const SLIDES = [
  { id: 'musik', label: storyData.prolog.musicLabel || 'Lagu Kita', audio: storyData.prolog.audio },
  { id: 'ucapan', label: storyData.prolog.chapterLabel, audio: storyData.prolog.audio },
  { id: 'bab-1', label: storyData.chapter1.chapterLabel, audio: storyData.chapter1.audio },
  { id: 'bab-2', label: storyData.chapter3.chapterLabel, audio: storyData.chapter3.audio },
  { id: 'lilin', label: storyData.candlePage.chapterLabel, audio: storyData.candlePage.audio, dark: true },
  {
    id: 'surat',
    label: storyData.letterPage.chapterLabel,
    audio: storyData.letterPage.audio || storyData.candlePage.audio,
  },
  {
    id: 'penutup',
    label: storyData.backCover.chapterLabel,
    audio: storyData.letterPage.audio || storyData.candlePage.audio,
  },
];

// Halaman sampul & PIN ulang tahun aktif (231204)
const SKIP_COVER_FOR_TESTING = false;

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(SKIP_COVER_FOR_TESTING);
  const [showBloom, setShowBloom] = useState(SKIP_COVER_FOR_TESTING);
  const [activeSlide, setActiveSlide] = useState(0);

  const scrollContainerRef = useRef(null);
  const slideRefs = useRef([]);

  useEffect(() => {
    document.title = storyData.meta.siteTitle || 'Untuk Siti Nur Aisyah — 23 Desember';
    if (storyData.prolog.audio?.youtubeId) {
      audioManager.initYouTube('yt-audio-player', storyData.prolog.audio.youtubeId);
    }
    // Jika browser sempat memblokir autoplay sebelum sentuhan pertama, langsung bunyikan saat ada sentuhan
    const handleFirstTouch = () => {
      audioManager.unlock();
      audioManager.retryPendingIfBlocked();
    };
    window.addEventListener('pointerdown', handleFirstTouch, { passive: true });
    return () => window.removeEventListener('pointerdown', handleFirstTouch);
  }, []);

  // Pantau slide aktif secara presisi lewat posisi tengah kontainer scroll (akurat untuk Bab 1 yang tinggi)
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!isUnlocked || !container) return;

    let rafId = null;
    const detectActiveSlide = () => {
      const containerRect = container.getBoundingClientRect();
      // Gunakan titik 55% layar agar halaman Video / Kue langsung terdeteksi begitu dibuka
      const midY = containerRect.top + containerRect.height * 0.55;

      for (let i = 0; i < slideRefs.current.length; i += 1) {
        const el = slideRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= midY && rect.bottom >= midY) {
          setActiveSlide((prev) => (prev !== i ? i : prev));
          break;
        }
      }
    };

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(detectActiveSlide);
    };

    detectActiveSlide();
    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      container.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isUnlocked]);

  // Atur lagu otomatis saat berpindah slide:
  // - Slide 0 & 1: menunggu tombol Putar Sekarang, lalu lanjut selama di bagian awal (0..2)
  // - Slide 3 (Halaman Video): audio website berhenti otomatis
  // - Slide 4+ (Setelah Video): pindah ke lagu baru (jika sudah diisi), atau tetap diam sampai lagu baru diisi
  useEffect(() => {
    if (!isUnlocked || showBloom) return;

    if (activeSlide === 3) {
      audioManager.pauseForVideo();
      return;
    }

    if (activeSlide <= 2) {
      if (audioManager.sourceMode !== 'none') {
        audioManager.resumeFromVideo();
      }
      if (activeSlide === 2) {
        audioManager.playTrack(SLIDES[2]?.audio);
      }
      return;
    }

    // Slide 4 (Halaman Kue): paksa langsung putar lagu Jamrud otomatis
    // Slide 5-6 (Surat & Penutup): lanjutkan lagu Jamrud
    const nextSlideAudio = SLIDES[activeSlide]?.audio;
    audioManager.playTrack(nextSlideAudio, {
      stopIfEmpty: true,
      force: activeSlide === 4,
    });
  }, [isUnlocked, showBloom, activeSlide]);

  const scrollToSlide = (idx) => {
    const target = slideRefs.current[idx];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleUnlock = useCallback(() => {
    audioManager.unlock();
    setActiveSlide(0);
    setIsUnlocked(true);
    setShowBloom(true);
  }, []);

  const handleFinishBloom = useCallback(() => {
    setShowBloom(false);
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-[9999px] -top-[9999px] h-[1px] w-[1px] overflow-hidden opacity-0"
      >
        <div id="yt-audio-player" />
      </div>

      {/* Kontainer Utama */}
      <div className="relative h-[100dvh] w-full overflow-hidden bg-paper-dark">
        {/* Tampilan Slide Siap Scroll (sudah berada di balik bunga agar tidak terasa pindah halaman) */}
        {isUnlocked && (
          <motion.div
            initial={{ opacity: 0.9, scale: 0.985 }}
            animate={{
              opacity: showBloom ? 0.92 : 1,
              scale: showBloom ? 0.985 : 1,
            }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="h-[100dvh] w-full"
          >
            <BookFrame
              slides={SLIDES}
              activeSlide={activeSlide}
              onJumpToSlide={scrollToSlide}
              darkTheme={Boolean(SLIDES[activeSlide]?.dark)}
              scrollContainerRef={scrollContainerRef}
            >
              {/* Slide 1: Khusus Fokus Putar Musik Piringan Hitam */}
              <section
                ref={(el) => {
                  slideRefs.current[0] = el;
                }}
                data-slide-index={0}
                className="h-[100dvh] w-full shrink-0 snap-start snap-always"
                style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
              >
                <VinylMusicPage
                  data={storyData.prolog}
                  onSlideDown={() => scrollToSlide(1)}
                />
              </section>

              {/* Slide 2: Ucapan Prolog */}
              <section
                ref={(el) => {
                  slideRefs.current[1] = el;
                }}
                data-slide-index={1}
                className="h-[100dvh] w-full shrink-0 snap-start snap-always"
                style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
              >
                <PrologPage
                  data={storyData.prolog}
                  onSlideDown={() => scrollToSlide(2)}
                />
              </section>

              {/* Slide 3: Bab I Runtuyan Foto Zigzag ke Bawah (bukan diklik) */}
              <section
                ref={(el) => {
                  slideRefs.current[2] = el;
                }}
                data-slide-index={2}
                className="min-h-[100dvh] w-full shrink-0 snap-start"
                style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
              >
                <ScrapbookTrailPage data={storyData.chapter1} />
              </section>

              {/* Slide 4: Bab II Video + Notes Geser */}
              <section
                ref={(el) => {
                  slideRefs.current[3] = el;
                }}
                data-slide-index={3}
                className="h-[100dvh] w-full shrink-0 snap-start snap-always"
                style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
              >
                <VideoGalleryPage
                  data={storyData.chapter3}
                  isActive={activeSlide === 3}
                />
              </section>

              {/* Slide 5: Tiup Lilin */}
              <section
                ref={(el) => {
                  slideRefs.current[4] = el;
                }}
                data-slide-index={4}
                className="h-[100dvh] w-full shrink-0 snap-start snap-always"
                style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
              >
                <CandlePage
                  data={storyData.candlePage}
                  onProceedToLetter={() => scrollToSlide(5)}
                />
              </section>

              {/* Slide 6: Surat & Voice Note */}
              <section
                ref={(el) => {
                  slideRefs.current[5] = el;
                }}
                data-slide-index={5}
                className="h-[100dvh] w-full shrink-0 snap-start snap-always"
                style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
              >
                <LetterPage
                  data={storyData.letterPage}
                  isActive={activeSlide === 5}
                  onSlideDown={() => scrollToSlide(6)}
                />
              </section>

              {/* Slide 7: Penutup & WhatsApp */}
              <section
                ref={(el) => {
                  slideRefs.current[6] = el;
                }}
                data-slide-index={6}
                className="h-[100dvh] w-full shrink-0 snap-start snap-always"
                style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
              >
                <BackCoverPage
                  data={storyData.backCover}
                  onReplay={() => scrollToSlide(0)}
                />
              </section>
            </BookFrame>
          </motion.div>
        )}

        {/* Lapisan Bunga 3D: mekar penuh lalu perlahan memudar halus menyatu dengan halaman */}
        <AnimatePresence>
          {showBloom && (
            <motion.div
              key="flower-bloom-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{
                opacity: 0,
                scale: 1.07,
                filter: 'blur(4px)',
              }}
              transition={{
                opacity: { duration: 1.15, ease: [0.22, 1, 0.36, 1] },
                scale: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
                filter: { duration: 1.1, ease: 'easeOut' },
              }}
              className="fixed inset-0 z-50"
            >
              <FlowerBloomIntro onContinue={handleFinishBloom} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sampul Depan & PIN (lapisan paling atas sebelum dibuka) */}
        <AnimatePresence>
          {!isUnlocked && (
            <motion.div
              key="cover-gate"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-[60]"
            >
              <CoverPage data={storyData.cover} onUnlock={handleUnlock} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
