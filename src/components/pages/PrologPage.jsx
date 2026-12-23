import React from 'react';
import { motion } from 'framer-motion';
import { BookOrnament, HeartLineIcon } from '../Icons';
import { PostmarkStamp, WarmLightMotes } from '../RomanticDecor';

export default function PrologPage({ data, onSlideDown }) {
  return (
    <div className="relative flex h-full flex-col justify-between px-6 pb-6 pt-16">
      <WarmLightMotes gold={false} />

      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[338px] flex-col">
        {/* Kartu Ucapan Bergaya Kertas Surat Eksklusif */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[20px] border border-accent-maroon/20 bg-[#FFF9FA]/92 p-[6px] shadow-polaroid backdrop-blur-sm"
        >
          {/* Bingkai dalam tipis seperti kartu ucapan buatan tangan */}
          <div className="relative rounded-[15px] border border-accent-rose/25 bg-gradient-to-b from-[#FFFDFE] to-[#FDF3F5] px-5 pb-6 pt-5">
            {/* Washi tape lembut di bagian atas kartu */}
            <div
              aria-hidden="true"
              className="washi-tape pointer-events-none absolute -top-3 left-1/2 h-4 w-20 -translate-x-1/2 -rotate-1 rounded-[1px]"
            />

            {/* Header Kartu Ucapan */}
            <div className="flex items-center justify-between border-b border-accent-maroon/12 pb-3.5">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-maroon/10 text-accent-maroon">
                  <HeartLineIcon className="h-3.5 w-3.5" filled />
                </span>
                <div>
                  <p className="font-sans text-[9.5px] font-semibold uppercase tracking-[0.2em] text-accent-rose">
                    Untuk Kamu
                  </p>
                  <p className="font-serif text-[16px] font-semibold italic leading-tight text-ink">
                    Siti Nur Aisyah
                  </p>
                </div>
              </div>

              <PostmarkStamp text="23 DES" subtext="2026" className="h-11 w-11 opacity-80" />
            </div>

            {/* Isi Pesan Ucapan */}
            <div className="mt-4 space-y-3.5">
              {data.paragraphs.map((text, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.15 + index * 0.25,
                    ease: 'easeOut',
                  }}
                  className="font-body text-[15px] leading-[1.85] text-ink"
                >
                  {text}
                </motion.p>
              ))}
            </div>

            {/* Penutup Kartu */}
            <div className="mt-5 flex items-center justify-between border-t border-accent-maroon/12 pt-3.5">
              <BookOrnament className="h-3.5 w-14 text-accent-rose" />
              <span className="font-hand text-[20px] text-accent-maroon">
                Dari aku yang sayang kamu ♡
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Petunjuk Geser ke Bawah */}
      <div className="relative z-10 flex justify-center pb-1">
        <button
          type="button"
          onClick={onSlideDown}
          className="inline-flex flex-col items-center gap-1 rounded-full bg-[#FFF8F9]/80 px-4 py-1.5 text-accent-maroon shadow-sm backdrop-blur-sm active:opacity-60"
        >
          <span className="font-hand text-[19px] leading-none">
            Geser ke bawah buat lihat kenangan kita
          </span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="font-sans text-xs leading-none"
          >
            ↓
          </motion.span>
        </button>
      </div>
    </div>
  );
}
