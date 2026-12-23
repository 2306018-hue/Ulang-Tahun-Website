import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { audioManager } from '../utils/audioManager';
import { storyData } from '../data/storyData';
import { MusicNoteIcon, PauseIcon, PlayIcon } from './Icons';

export default function MiniAudioPlayer({ darkTheme = false }) {
  const [audioState, setAudioState] = useState(audioManager.getState());

  useEffect(() => {
    return audioManager.subscribe(setAudioState);
  }, []);

  const title = audioState.currentTitle || storyData.prolog.audio.title;
  const { isPlaying, videoPaused } = audioState;

  return (
    <button
      type="button"
      onClick={() => audioManager.togglePlayPause(storyData.prolog.audio)}
      aria-label={isPlaying ? 'Jeda musik latar' : 'Putar musik latar'}
      className={`group flex items-center gap-2 rounded-full border px-2.5 py-1.5 text-left transition-colors duration-300 ${
        darkTheme
          ? 'border-[#E6A9B6]/35 bg-[#381B24]/85 text-[#FCEEF0]'
          : 'border-accent-maroon/20 bg-[#FFF8F9]/90 text-ink shadow-sm'
      }`}
    >
      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors ${
          darkTheme
            ? 'bg-[#E6A9B6]/20 text-[#F3C5CE]'
            : 'bg-accent-maroon/12 text-accent-maroon'
        }`}
      >
        {isPlaying ? (
          <PauseIcon className="h-2.5 w-2.5" />
        ) : (
          <PlayIcon className="h-2.5 w-2.5 translate-x-[0.5px]" />
        )}
      </span>

      <div className="flex max-w-[148px] items-center gap-1.5 overflow-hidden">
        <motion.span
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={
            isPlaying ? { duration: 4, repeat: Infinity, ease: 'linear' } : { duration: 0.2 }
          }
          className="inline-flex shrink-0"
        >
          <MusicNoteIcon
            className={`h-3 w-3 ${
              darkTheme ? 'text-[#F3C5CE]' : 'text-accent-maroon'
            }`}
          />
        </motion.span>
        <span className="truncate font-sans text-[11px] font-medium tracking-tight">
          {videoPaused ? 'Jeda (Video)' : title}
        </span>
      </div>
    </button>
  );
}
