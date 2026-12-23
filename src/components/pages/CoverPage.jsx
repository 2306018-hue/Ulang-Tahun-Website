import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartLineIcon } from '../Icons';
import { BotanicalSprig, FloatingHearts, WarmLightMotes } from '../RomanticDecor';
import { audioManager } from '../../utils/audioManager';

const SOFT_PETALS = [
  { x: '16%', y: '18%', w: 12, h: 8, rot: 25, dur: 5.2, delay: 0.2 },
  { x: '82%', y: '24%', w: 10, h: 7, rot: -30, dur: 5.8, delay: 0.8 },
  { x: '22%', y: '76%', w: 11, h: 7, rot: 40, dur: 6.1, delay: 1.2 },
  { x: '78%', y: '72%', w: 13, h: 8, rot: -20, dur: 5.5, delay: 0.5 },
];

export default function CoverPage({ data, onUnlock }) {
  const [showKeypad, setShowKeypad] = useState(false);
  const [pin, setPin] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [shakeKey, setShakeKey] = useState(0);

  const pinLength = data.correctPin.length || 6;

  const handleOpenKeypad = () => {
    audioManager.unlock();
    setShowKeypad(true);
  };

  const handleDigit = (digit) => {
    if (pin.length >= pinLength) return;
    const nextPin = pin + digit;
    setPin(nextPin);
    setErrorMsg('');

    if (nextPin.length === pinLength) {
      if (nextPin === data.correctPin) {
        audioManager.unlock();
        setTimeout(() => {
          onUnlock();
        }, 260);
      } else {
        const msgs = data.wrongPinMessages || ['Coba lagi pelan-pelan ya'];
        const randomMsg = msgs[Math.floor(Math.random() * msgs.length)];
        setTimeout(() => {
          setErrorMsg(randomMsg);
          setShakeKey((k) => k + 1);
          setPin('');
        }, 220);
      }
    }
  };

  const handleBackspace = () => {
    if (pin.length === 0) return;
    setPin((p) => p.slice(0, -1));
    setErrorMsg('');
  };

  return (
    <div className="relative flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-paper-dark">
      <div
        className="cover-surface relative flex h-[100dvh] w-full max-w-[430px] flex-col items-center justify-between overflow-hidden px-7 py-8 text-center text-ink shadow-book"
        style={{
          paddingTop: 'calc(env(safe-area-inset-top) + 28px)',
          paddingBottom: 'calc(env(safe-area-inset-bottom) + 28px)',
        }}
      >
        <div className="paper-grain pointer-events-none absolute inset-0 opacity-65" />

        {/* Pendaran cahaya blush lembut di tengah */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[44%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFF9FA]/65 blur-3xl"
        />

        <WarmLightMotes gold={false} />
        <FloatingHearts />

        {/* Kelopak lembut mengambang pelan */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {SOFT_PETALS.map((p, idx) => (
            <motion.span
              key={idx}
              animate={{
                y: [-8, 12, -8],
                x: [-5, 6, -5],
                rotate: [p.rot, p.rot + 25, p.rot],
                opacity: [0.3, 0.65, 0.3],
              }}
              transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                left: p.x,
                top: p.y,
                width: p.w,
                height: p.h,
                borderRadius: '75% 25% 70% 30% / 60% 40% 60% 40%',
              }}
              className="absolute bg-accent-rose/45 blur-[0.3px]"
            />
          ))}
        </div>

        {/* Ranting bunga halus di tepi */}
        <BotanicalSprig className="pointer-events-none absolute -right-6 top-10 h-32 w-32 text-accent-rose/35" />
        <BotanicalSprig className="pointer-events-none absolute -left-6 bottom-12 h-32 w-32 rotate-180 text-accent-rose/30" />

        {/* Ornamen tipis atas */}
        <div className="relative z-10 flex items-center gap-2 opacity-80">
          <span className="h-[1px] w-8 bg-accent-maroon/30" />
          <HeartLineIcon className="h-3.5 w-3.5 text-accent-maroon" filled />
          <span className="h-[1px] w-8 bg-accent-maroon/30" />
        </div>

        {/* Bagian Tengah: Happy Birthday My Siti Nur Aisyah + 23 Desember */}
        <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {!showKeypad ? (
              <motion.div
                key="cover-hero"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="relative flex flex-col items-center"
              >
                <span className="font-serif text-[23px] italic tracking-wide text-accent-maroon">
                  {data.eyebrow}
                </span>

                <h1 className="mt-1 max-w-[300px] font-serif text-[38px] font-semibold leading-[1.1] tracking-tight text-ink">
                  {data.title}
                </h1>

                <p className="mt-3 font-hand text-[23px] tracking-wide text-ink-soft">
                  {data.dateText}
                </p>

                {/* Tombol Hati Timbul Berdetak */}
                <button
                  type="button"
                  onClick={handleOpenKeypad}
                  aria-label="Ketuk hati untuk memasukkan PIN"
                  className="group relative mt-10 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#FFF4F6]/80 bg-gradient-to-br from-[#B85269] via-[#9E4459] to-[#74283A] shadow-[0_12px_30px_rgba(122,40,62,0.35)] transition-transform active:scale-95"
                >
                  <motion.span
                    animate={{ scale: [1, 1.35, 1], opacity: [0.45, 0, 0.45] }}
                    transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute inset-0 rounded-full border-2 border-accent-maroon/50"
                  />
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-[#FFF6F8]"
                  >
                    <HeartLineIcon className="h-8 w-8" filled />
                  </motion.div>
                </button>

                <span className="mt-4 font-hand text-[21px] text-accent-maroon">
                  {data.tapHint}
                </span>
              </motion.div>
            ) : (
              <motion.div
                key="pin-pad"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="flex w-full max-w-[285px] flex-col items-center rounded-3xl border border-accent-maroon/20 bg-[#FFF9FA]/92 p-5 shadow-polaroid backdrop-blur-md"
              >
                <HeartLineIcon className="mb-1.5 h-5 w-5 text-accent-maroon" filled />
                <p className="font-serif text-[21px] font-semibold text-ink">
                  {data.pinPrompt}
                </p>

                {/* Indikator 6 digit PIN */}
                <motion.div
                  key={shakeKey}
                  animate={shakeKey > 0 ? { x: [0, -8, 8, -5, 5, 0] } : {}}
                  transition={{ duration: 0.38 }}
                  className="mt-4 flex items-center gap-3"
                >
                  {Array.from({ length: pinLength }).map((_, idx) => {
                    const filled = idx < pin.length;
                    return (
                      <span
                        key={idx}
                        className={`h-3 w-3 rounded-full border transition-all duration-200 ${
                          filled
                            ? 'scale-110 border-accent-maroon bg-accent-maroon'
                            : 'border-accent-maroon/35 bg-transparent'
                        }`}
                      />
                    );
                  })}
                </motion.div>

                {/* Pesan jika salah */}
                <div className="mt-2.5 flex h-8 items-center justify-center">
                  {errorMsg && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="font-hand text-[18px] leading-tight text-accent-maroon"
                    >
                      {errorMsg}
                    </motion.p>
                  )}
                </div>

                {/* Keypad Angka Bernuansa Blush Pink */}
                <div className="mt-1.5 grid w-full grid-cols-3 gap-2.5">
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                    <button
                      key={digit}
                      type="button"
                      onClick={() => handleDigit(digit)}
                      className="flex h-11 items-center justify-center rounded-xl border border-accent-maroon/15 bg-[#FDF2F4] font-serif text-2xl font-medium text-ink shadow-sm transition-colors active:bg-paper-blush"
                    >
                      {digit}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setShowKeypad(false);
                      setPin('');
                      setErrorMsg('');
                    }}
                    className="flex h-11 items-center justify-center rounded-xl font-sans text-[11px] font-medium text-ink-muted active:opacity-60"
                  >
                    Kembali
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDigit('0')}
                    className="flex h-11 items-center justify-center rounded-xl border border-accent-maroon/15 bg-[#FDF2F4] font-serif text-2xl font-medium text-ink shadow-sm transition-colors active:bg-paper-blush"
                  >
                    0
                  </button>
                  <button
                    type="button"
                    onClick={handleBackspace}
                    className="flex h-11 items-center justify-center rounded-xl font-sans text-xs font-medium text-ink-soft active:opacity-60"
                  >
                    Hapus
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Catatan kecil di bawah */}
        <div className="relative z-10 flex flex-col items-center">
          <p className="rounded-full bg-[#FFF8F9]/75 px-3.5 py-1 font-sans text-[11px] tracking-wide text-ink-soft shadow-sm">
            {data.soundHint}
          </p>
        </div>
      </div>
    </div>
  );
}
