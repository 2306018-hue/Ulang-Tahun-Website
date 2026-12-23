import React from 'react';
import MiniAudioPlayer from './MiniAudioPlayer';
import { Floating3DBackground } from './RomanticDecor';

export default function BookFrame({
  children,
  slides,
  activeSlide,
  onJumpToSlide,
  darkTheme = false,
  scrollContainerRef,
}) {
  const currentMeta = slides[activeSlide] || {};

  return (
    <div className="relative flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-paper-dark">
      {/* Frame mobile-only max-w-[430px] */}
      <div
        className={`relative flex h-[100dvh] w-full max-w-[430px] flex-col overflow-hidden shadow-book transition-colors duration-700 ${
          darkTheme ? 'bg-[#2B141D] text-[#FCEEF0]' : 'paper-surface text-ink'
        }`}
      >
        {/* Tekstur kertas halus */}
        <div
          className={`paper-grain pointer-events-none fixed inset-y-0 z-30 w-full max-w-[430px] ${
            darkTheme ? 'opacity-35' : 'opacity-100'
          }`}
        />

        {/* Bunga & love 3D timbul warna-warni bergerak di background */}
        <div className="pointer-events-none fixed inset-y-0 z-0 w-full max-w-[430px]">
          <Floating3DBackground darkTheme={darkTheme} />
        </div>

        {/* Header Mengambang (Label Bab + Pemutar Musik Mini) */}
        <header
          className="pointer-events-none absolute inset-x-0 top-0 z-40 flex items-center justify-between px-5 pb-3"
          style={{ paddingTop: 'calc(env(safe-area-inset-top) + 14px)' }}
        >
          <div
            className={`pointer-events-auto inline-flex items-center gap-2 rounded-full border px-3 py-1 backdrop-blur-sm transition-colors duration-500 ${
              darkTheme
                ? 'border-[#E6A9B6]/30 bg-[#381B24]/85 text-[#F3C5CE]'
                : 'border-accent-maroon/15 bg-[#FFF8F9]/90 text-accent-maroon shadow-sm'
            }`}
          >
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em]">
              {currentMeta.label}
            </span>
            <span
              className={`text-[10px] ${
                darkTheme ? 'text-[#E6A9B6]/65' : 'text-ink-muted'
              }`}
            >
              · {activeSlide + 1}/{slides.length}
            </span>
          </div>

          <div className="pointer-events-auto">
            <MiniAudioPlayer darkTheme={darkTheme} />
          </div>
        </header>

        {/* Indikator Slide Vertikal di Sisi Kanan */}
        <nav
          aria-label="Navigasi bab cerita"
          className="absolute right-2.5 top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-2"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => onJumpToSlide(idx)}
                aria-label={`Buka ${slide.label}`}
                className="group flex h-4 w-4 items-center justify-center"
              >
                <span
                  className={`rounded-full transition-all duration-300 ${
                    isActive
                      ? darkTheme
                        ? 'h-4 w-1.5 bg-[#E7C582]'
                        : 'h-4 w-1.5 bg-accent-maroon'
                      : darkTheme
                        ? 'h-1.5 w-1.5 bg-[#F5EDE0]/25 group-hover:bg-[#F5EDE0]/50'
                        : 'h-1.5 w-1.5 bg-ink/20 group-hover:bg-ink/45'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Kontainer Slide Vertikal Penuh (100dvh per slide) */}
        <div
          ref={scrollContainerRef}
          className="vertical-slides relative z-10 h-full w-full"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
