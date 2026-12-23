import { Howl, Howler } from 'howler';

const BASE_BGM_VOLUME = 0.72;
const DUCKED_BGM_VOLUME = 0.12;
const YT_BASE_VOLUME = 78;
const YT_DUCKED_VOLUME = 14;

class StorybookAudioManager {
  constructor() {
    this.currentHowl = null;
    this.currentSrc = null;
    this.currentTitle = '';
    this.currentArtist = '';
    this.isUnlocked = false;
    this.userPaused = false;
    this.videoPaused = false;
    this.isDucked = false;
    this.isPlaying = false;
    this.hasError = false;
    this.voiceNoteHowl = null;
    this.listeners = new Set();

    // YouTube IFrame Player Bridge
    this.sourceMode = 'none'; // 'none' | 'howler' | 'youtube'
    this.ytPlayer = null;
    this.ytReady = false;
    this.ytVideoId = null;
    this.ytStartSeconds = 0;
    this.ytTrackVolume = YT_BASE_VOLUME;
    this.ytPendingPlay = false;
    this.ytProgressTimer = null;
    this.ytCurrentTime = 0;
    this.ytDuration = 0;
    this.localAvailability = new Map();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.getState());
    return () => this.listeners.delete(listener);
  }

  notify() {
    const state = this.getState();
    this.listeners.forEach((fn) => fn(state));
  }

  getState() {
    return {
      isUnlocked: this.isUnlocked,
      currentSrc: this.currentSrc,
      currentTitle: this.currentTitle,
      currentArtist: this.currentArtist,
      isPlaying: this.isPlaying,
      userPaused: this.userPaused,
      videoPaused: this.videoPaused,
      isDucked: this.isDucked,
      hasError: this.hasError,
      sourceMode: this.sourceMode,
      ytReady: this.ytReady,
      currentTime: this.ytCurrentTime,
      duration: this.ytDuration,
    };
  }

  unlock() {
    this.isUnlocked = true;
    try {
      if (Howler.ctx && Howler.ctx.state === 'suspended') {
        Howler.ctx.resume();
      }
      Howler.autoUnlock = true;
    } catch {
      // ignore
    }
    this.notify();
  }

  getTargetVolume() {
    return this.isDucked ? DUCKED_BGM_VOLUME : BASE_BGM_VOLUME;
  }

  async checkLocalAudioExists(src) {
    if (!src) return false;
    if (this.localAvailability.has(src)) {
      return this.localAvailability.get(src);
    }
    try {
      const res = await fetch(src, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      const valid = res.ok && !contentType.includes('text/html');
      this.localAvailability.set(src, valid);
      return valid;
    } catch {
      this.localAvailability.set(src, false);
      return false;
    }
  }

  initYouTube(containerId, videoId) {
    if (!videoId) return;
    if (!this.ytVideoId) {
      this.ytVideoId = videoId;
    }

    const createPlayer = () => {
      if (this.ytPlayer || !document.getElementById(containerId)) return;
      if (!window.YT || !window.YT.Player) return;

      const initialId = this.ytVideoId || videoId;
      this.ytPlayer = new window.YT.Player(containerId, {
        height: '1',
        width: '1',
        videoId: initialId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          loop: 1,
          playlist: initialId,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: (event) => {
            this.ytReady = true;
            try {
              event.target.unMute();
              event.target.setVolume(this.isDucked ? YT_DUCKED_VOLUME : this.ytTrackVolume);
            } catch {
              // ignore
            }
            if (this.ytPendingPlay && !this.userPaused && !this.videoPaused) {
              this.ytPendingPlay = false;
              if (this.ytVideoId && this.ytVideoId !== initialId) {
                event.target.loadVideoById({
                  videoId: this.ytVideoId,
                  startSeconds: this.ytStartSeconds || 0,
                });
              } else {
                if (this.ytStartSeconds > 0) {
                  event.target.seekTo(this.ytStartSeconds, true);
                }
                event.target.playVideo();
              }
            }
            this.notify();
          },
          onStateChange: (event) => {
            const YTState = window.YT?.PlayerState;
            if (!YTState) return;
            if (event.data === YTState.PLAYING) {
              // Jika sedang berada di halaman video atau user mem-pause, langsung hentikan segera
              if (this.videoPaused || this.userPaused) {
                try {
                  event.target.pauseVideo();
                } catch {
                  // ignore
                }
                this.isPlaying = false;
                this.notify();
                return;
              }
              this.sourceMode = 'youtube';
              this.isPlaying = true;
              this.ytPendingPlay = false;
              this.hasError = false;
              this.ytDuration = event.target.getDuration() || 0;
              this.startYtProgressLoop();
              this.notify();
            } else if (event.data === YTState.CUED && this.ytPendingPlay && !this.userPaused && !this.videoPaused) {
              event.target.playVideo();
            } else if (event.data === YTState.PAUSED) {
              if (this.sourceMode === 'youtube') {
                this.isPlaying = false;
                this.stopYtProgressLoop();
                this.notify();
              }
            } else if (event.data === YTState.ENDED) {
              event.target.seekTo(this.ytStartSeconds || 0, true);
              event.target.playVideo();
            }
          },
          onError: () => {
            this.hasError = true;
            this.isPlaying = false;
            this.notify();
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      createPlayer();
      return;
    }

    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') prevReady();
      createPlayer();
    };

    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(tag);
    }
  }

  startYtProgressLoop() {
    this.stopYtProgressLoop();
    this.ytProgressTimer = setInterval(() => {
      if (this.ytPlayer && this.ytReady && this.sourceMode === 'youtube') {
        try {
          this.ytCurrentTime = this.ytPlayer.getCurrentTime() || 0;
          this.ytDuration = this.ytPlayer.getDuration() || this.ytDuration;
          this.notify();
        } catch {
          // ignore
        }
      }
    }, 500);
  }

  stopYtProgressLoop() {
    if (this.ytProgressTimer) {
      clearInterval(this.ytProgressTimer);
      this.ytProgressTimer = null;
    }
  }

  startVinylTrack(track) {
    this.unlock();
    this.userPaused = false;
    this.videoPaused = false;
    this.currentTitle = track.title || 'Alamak';
    this.currentArtist = track.artist || '';
    this.currentSrc = track.src || null;

    const hasLocal = track.src ? this.localAvailability.get(track.src) === true : false;

    if (hasLocal) {
      this.playHowlerTrack(track, true);
      return;
    }

    if (track.youtubeId) {
      this.switchYouTubeTrack(track, true);
    }
  }

  switchYouTubeTrack(track, forcePlay = false) {
    if (!track?.youtubeId) return;
    this.sourceMode = 'youtube';
    this.currentTitle = track.title || this.currentTitle;
    this.currentArtist = track.artist || '';
    this.currentSrc = track.src || null;
    if (forcePlay) {
      this.userPaused = false;
      this.videoPaused = false;
    }

    if (this.currentHowl) {
      try {
        this.currentHowl.stop();
      } catch {
        // ignore
      }
    }

    const isSameVideo = this.ytVideoId === track.youtubeId;
    this.ytVideoId = track.youtubeId;
    this.ytStartSeconds = Number(track.startSeconds) || 0;
    this.ytTrackVolume = typeof track.volume === 'number' ? track.volume : YT_BASE_VOLUME;

    if (this.ytPlayer && this.ytReady) {
      try {
        this.ytPlayer.unMute();
        this.ytPlayer.setVolume(this.isDucked ? YT_DUCKED_VOLUME : this.ytTrackVolume);
        if (!isSameVideo) {
          this.ytCurrentTime = this.ytStartSeconds;
          this.ytDuration = 0;
          if (!this.userPaused && !this.videoPaused) {
            this.ytPendingPlay = true;
            this.ytPlayer.loadVideoById({
              videoId: track.youtubeId,
              startSeconds: this.ytStartSeconds,
            });
            this.ytPlayer.playVideo();
          } else {
            this.ytPlayer.cueVideoById({
              videoId: track.youtubeId,
              startSeconds: this.ytStartSeconds,
            });
            this.isPlaying = false;
          }
        } else if ((!this.userPaused && !this.videoPaused) || forcePlay) {
          if (!this.isPlaying) {
            this.ytPendingPlay = true;
            if (this.ytCurrentTime < this.ytStartSeconds) {
              this.ytPlayer.seekTo(this.ytStartSeconds, true);
            }
            this.ytPlayer.playVideo();
          }
        }
      } catch {
        this.ytPendingPlay = true;
      }
    } else {
      this.ytPendingPlay = true;
    }
    this.notify();
  }

  playHowlerTrack(track, forcePlay = false) {
    if (!track || !track.src) return;

    if (this.currentSrc === track.src && this.currentHowl && this.sourceMode === 'howler') {
      this.currentTitle = track.title || this.currentTitle;
      if ((!this.userPaused && !this.videoPaused) || forcePlay) {
        if (!this.currentHowl.playing()) {
          this.currentHowl.play();
        }
        this.currentHowl.fade(0, this.getTargetVolume(), 700);
        this.isPlaying = true;
      }
      this.notify();
      return;
    }

    const prevHowl = this.currentHowl;
    if (prevHowl) {
      try {
        const currentVol = prevHowl.volume();
        prevHowl.fade(currentVol, 0, 750);
        setTimeout(() => {
          try {
            prevHowl.stop();
            prevHowl.unload();
          } catch {
            // ignore
          }
        }, 780);
      } catch {
        // ignore
      }
    }

    if (this.sourceMode === 'youtube' && this.ytPlayer && this.ytReady) {
      try {
        this.ytPlayer.pauseVideo();
      } catch {
        // ignore
      }
    }

    this.sourceMode = 'howler';
    this.currentSrc = track.src;
    this.currentTitle = track.title || 'Lagu Latar';
    this.currentArtist = track.artist || '';
    this.hasError = false;

    const howl = new Howl({
      src: [track.src],
      loop: true,
      html5: false,
      volume: 0,
      onloaderror: () => {
        if (this.currentHowl === howl) {
          this.hasError = true;
          this.isPlaying = false;
          this.notify();
        }
      },
      onplay: () => {
        if (this.currentHowl === howl) {
          this.isPlaying = true;
          this.notify();
        }
      },
      onpause: () => {
        if (this.currentHowl === howl) {
          this.isPlaying = false;
          this.notify();
        }
      },
    });

    this.currentHowl = howl;
    if ((this.isUnlocked && !this.userPaused && !this.videoPaused) || forcePlay) {
      howl.play();
      howl.fade(0, this.getTargetVolume(), 900);
      this.isPlaying = true;
    }
    this.notify();
  }

  /**
   * Dipanggil saat berganti slide:
   * - Jika ada file mp3 lokal untuk slide itu -> putar file lokal.
   * - Jika ada youtubeId di slide itu -> putar/ganti video YouTube-nya (jika sebelumnya sudah aktif/unlocked).
   * - Jika tidak ada keduanya (misal lagu baru belum diisi), hentikan musik lama jika `stopIfEmpty = true`.
   */
  async playTrack(track, { stopIfEmpty = false, force = false } = {}) {
    if (!track) {
      if (stopIfEmpty) this.pauseForVideo();
      return;
    }
    const hasLocal = await this.checkLocalAudioExists(track.src);
    if (hasLocal) {
      if (force) this.userPaused = false;
      this.videoPaused = false;
      this.playHowlerTrack(track, force);
      return;
    }

    if (track.youtubeId) {
      this.videoPaused = false;
      this.switchYouTubeTrack(track, force);
      return;
    }

    if (stopIfEmpty) {
      this.pauseForVideo();
      this.currentTitle = track.title || '';
      this.notify();
    }
  }

  retryPendingIfBlocked() {
    if (
      this.ytPendingPlay &&
      this.ytPlayer &&
      this.ytReady &&
      this.sourceMode === 'youtube' &&
      !this.isPlaying &&
      !this.userPaused &&
      !this.videoPaused
    ) {
      try {
        this.ytPlayer.setVolume(this.isDucked ? YT_DUCKED_VOLUME : this.ytTrackVolume);
        this.ytPlayer.playVideo();
      } catch {
        // ignore
      }
    }
  }

  togglePlayPause(fallbackTrack = null) {
    this.unlock();

    if (this.sourceMode === 'none' && fallbackTrack) {
      this.startVinylTrack(fallbackTrack);
      return;
    }

    if (this.sourceMode === 'youtube' && this.ytPlayer && this.ytReady) {
      if (this.isPlaying) {
        this.userPaused = true;
        this.ytPlayer.pauseVideo();
        this.isPlaying = false;
      } else {
        this.userPaused = false;
        this.videoPaused = false;
        this.ytPlayer.setVolume(this.isDucked ? YT_DUCKED_VOLUME : this.ytTrackVolume);
        this.ytPlayer.playVideo();
        this.isPlaying = true;
      }
      this.notify();
      return;
    }

    if (!this.currentHowl || this.hasError) {
      this.userPaused = !this.userPaused;
      this.notify();
      return;
    }

    if (this.isPlaying) {
      this.userPaused = true;
      const vol = this.currentHowl.volume();
      this.currentHowl.fade(vol, 0, 350);
      setTimeout(() => {
        if (this.userPaused && this.currentHowl) {
          this.currentHowl.pause();
        }
      }, 360);
      this.isPlaying = false;
    } else {
      this.userPaused = false;
      this.videoPaused = false;
      if (!this.currentHowl.playing()) {
        this.currentHowl.play();
      }
      this.currentHowl.fade(0, this.getTargetVolume(), 450);
      this.isPlaying = true;
    }
    this.notify();
  }

  pauseForVideo() {
    this.videoPaused = true;
    this.ytPendingPlay = false;

    if (this.ytPlayer && this.ytReady) {
      try {
        this.ytPlayer.pauseVideo();
      } catch {
        // ignore
      }
      this.stopYtProgressLoop();
      this.isPlaying = false;
    }

    if (this.currentHowl && this.currentHowl.playing()) {
      const vol = this.currentHowl.volume();
      this.currentHowl.fade(vol, 0, 350);
      const targetHowl = this.currentHowl;
      setTimeout(() => {
        if (this.videoPaused && targetHowl) {
          targetHowl.pause();
        }
      }, 370);
      this.isPlaying = false;
    }
    this.notify();
  }

  resumeFromVideo() {
    if (!this.videoPaused) return;
    this.videoPaused = false;

    if (this.sourceMode === 'youtube' && this.ytPlayer && this.ytReady && !this.userPaused) {
      try {
        this.ytPlayer.setVolume(this.isDucked ? YT_DUCKED_VOLUME : this.ytTrackVolume);
        this.ytPlayer.playVideo();
        this.isPlaying = true;
      } catch {
        // ignore
      }
      this.notify();
      return;
    }

    if (this.currentHowl && !this.userPaused && this.isUnlocked && !this.hasError) {
      if (!this.currentHowl.playing()) {
        this.currentHowl.play();
      }
      this.currentHowl.fade(0, this.getTargetVolume(), 650);
      this.isPlaying = true;
    }
    this.notify();
  }

  setDucking(duck) {
    this.isDucked = duck;
    if (this.sourceMode === 'youtube' && this.ytPlayer && this.ytReady) {
      try {
        this.ytPlayer.setVolume(duck ? YT_DUCKED_VOLUME : this.ytTrackVolume);
      } catch {
        // ignore
      }
    }
    if (this.currentHowl && this.currentHowl.playing()) {
      const currentVol = this.currentHowl.volume();
      this.currentHowl.fade(currentVol, this.getTargetVolume(), 450);
    }
    this.notify();
  }

  stopAllVoiceNotes() {
    if (this.voiceNoteHowl) {
      try {
        this.voiceNoteHowl.stop();
        this.voiceNoteHowl.unload();
      } catch {
        // ignore
      }
      this.voiceNoteHowl = null;
    }
    if (this.isDucked) {
      this.setDucking(false);
    }
  }
}

export const audioManager = new StorybookAudioManager();
