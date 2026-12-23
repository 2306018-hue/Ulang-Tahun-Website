import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOrnament, HeartLineIcon } from '../Icons';
import { BotanicalSprig, PostmarkStamp } from '../RomanticDecor';

export default function BackCoverPage({ data, onReplay }) {
  const [replyText, setReplyText] = useState('');

  const cleanNumber = (data.whatsappNumber || '').replace(/[^0-9]/g, '');
  const finalMessage = replyText.trim() || data.defaultWhatsappMessage;
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(finalMessage)}`;

  return (
    <div className="relative flex h-full flex-col items-center justify-between px-6 pb-6 pt-16 text-center">
      <BotanicalSprig className="pointer-events-none absolute -left-5 top-16 h-24 w-24 rotate-45 text-accent-rose/25" />
      <BotanicalSprig className="pointer-events-none absolute -right-5 bottom-14 h-24 w-24 -rotate-[135deg] text-accent-gold/25" />

      <div className="relative z-10 mt-2 flex flex-col items-center">
        <PostmarkStamp text="23 DES" subtext="AISYAH" className="mb-3 h-12 w-12" />
        <BookOrnament className="h-4 w-20 text-accent-gold" />
        <h2 className="mt-2.5 max-w-[275px] font-serif text-[27px] font-semibold leading-tight text-ink">
          {data.title}
        </h2>
        <p className="mt-2.5 max-w-[290px] font-body text-[14px] leading-relaxed text-ink-soft">
          {data.closingLine}
        </p>
      </div>

      {/* Kotak Kertas Catatan Opsional & Tombol Langsung ke WhatsApp */}
      <div className="relative z-10 my-auto w-full max-w-[300px]">
        <label
          htmlFor="wa-reply-note"
          className="mb-2 block text-left font-sans text-[11px] font-medium text-ink-soft"
        >
          {data.noteLabel}
        </label>
        <textarea
          id="wa-reply-note"
          rows={3}
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          placeholder={data.notePlaceholder}
          className="ruled-paper w-full resize-none rounded-sm border border-ink/15 bg-[#FFFDF8] p-3 font-hand text-[19px] leading-[28px] text-ink placeholder:text-ink-muted/70 focus:border-accent-maroon/40 focus:outline-none"
        />

        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileTap={{ scale: 0.97 }}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent-maroon px-5 py-3 font-sans text-xs font-medium tracking-wide text-[#FFFDF7] shadow-paper transition-opacity hover:opacity-95"
        >
          <HeartLineIcon className="h-4 w-4" filled />
          <span>{data.sendButtonText}</span>
        </motion.a>
      </div>

      <div className="relative z-10 pb-2">
        <button
          type="button"
          onClick={onReplay}
          className="font-sans text-[11.5px] font-medium text-ink-muted underline decoration-ink/20 underline-offset-4 active:opacity-60"
        >
          {data.replayButtonText} ↑
        </button>
      </div>
    </div>
  );
}
