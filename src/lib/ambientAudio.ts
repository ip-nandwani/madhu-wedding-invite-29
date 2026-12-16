type AudioListener = (isPlaying: boolean) => void;

declare global {
  interface Window {
    YT?: {
      Player: new (
        elementId: string,
        options: {
          height: string;
          width: string;
          videoId: string;
          playerVars: Record<string, number | string>;
          events: {
            onReady: (event: { target: YouTubePlayer }) => void;
            onStateChange: (event: { data: number }) => void;
          };
        }
      ) => YouTubePlayer;
      PlayerState: {
        ENDED: number;
        PLAYING?: number;
        PAUSED?: number;
        BUFFERING?: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YouTubePlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  unMute?: () => void;
  setVolume: (volume: number) => void;
  destroy: () => void;
}

let player: YouTubePlayer | null = null;
let isPlaying = false;
let wantsPlaying = false;
let playerReady = false;
let pendingStart = false;
let apiLoadingPromise: Promise<void> | null = null;
let unlockListenersAttached = false;
const listeners = new Set<AudioListener>();

function notify() {
  listeners.forEach((listener) => listener(isPlaying));
}

function detachUnlockListeners() {
  if (!unlockListenersAttached || typeof window === "undefined") return;
  unlockListenersAttached = false;
  window.removeEventListener("touchend", handleGestureUnlock, true);
  window.removeEventListener("pointerup", handleGestureUnlock, true);
  window.removeEventListener("click", handleGestureUnlock, true);
}

function handleGestureUnlock() {
  if (!wantsPlaying || isPlaying) {
    detachUnlockListeners();
    return;
  }
  if (player && playerReady) {
    player.unMute?.();
    player.setVolume(70);
    player.playVideo();
  }
}

function attachUnlockListeners() {
  if (unlockListenersAttached || typeof window === "undefined") return;
  unlockListenersAttached = true;
  window.addEventListener("touchend", handleGestureUnlock, { capture: true, passive: true });
  window.addEventListener("pointerup", handleGestureUnlock, { capture: true, passive: true });
  window.addEventListener("click", handleGestureUnlock, { capture: true, passive: true });
}

function loadYouTubeApi(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.YT?.Player) return Promise.resolve();
  if (apiLoadingPromise) return apiLoadingPromise;

  apiLoadingPromise = new Promise((resolve) => {
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousReady?.();
      resolve();
    };

    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(script);
    }
  });

  return apiLoadingPromise;
}

function createHiddenPlayer() {
  if (player || !window.YT?.Player) return;

  let host = document.getElementById("mangal-rang-player");
  if (!host) {
    host = document.createElement("div");
    host.id = "mangal-rang-player";
    host.setAttribute("aria-hidden", "true");
    host.style.position = "fixed";
    host.style.width = "1px";
    host.style.height = "1px";
    host.style.left = "0";
    host.style.bottom = "0";
    host.style.opacity = "0.001";
    host.style.pointerEvents = "none";
    host.style.zIndex = "-1";
    document.body.appendChild(host);
  }

  player = new window.YT.Player(host.id, {
    height: "1",
    width: "1",
    videoId: "uYNUNqeDjaY",
    playerVars: {
      autoplay: 0,
      controls: 0,
      disablekb: 1,
      fs: 0,
      loop: 1,
      modestbranding: 1,
      origin: window.location.origin,
      playsinline: 1,
      rel: 0,
      playlist: "uYNUNqeDjaY",
    },
    events: {
      onReady: (event) => {
        playerReady = true;
        event.target.unMute?.();
        event.target.setVolume(70);
        if (pendingStart || wantsPlaying) {
          pendingStart = false;
          event.target.playVideo();
        }
      },
      onStateChange: (event) => {
        const playingState = window.YT?.PlayerState.PLAYING ?? 1;
        const pausedState = window.YT?.PlayerState.PAUSED ?? 2;
        const endedState = window.YT?.PlayerState.ENDED ?? 0;

        if (event.data === playingState) {
          isPlaying = true;
          detachUnlockListeners();
          notify();
        } else if (event.data === pausedState) {
          isPlaying = false;
          notify();
        } else if (event.data === endedState) {
          player?.playVideo();
        }
      },
    },
  });
}

export async function prepareAmbientAudio() {
  await loadYouTubeApi();
  createHiddenPlayer();
}

export function startAmbientAudio() {
  wantsPlaying = true;

  if (player && playerReady) {
    player.unMute?.();
    player.setVolume(70);
    player.playVideo();
    attachUnlockListeners();
    return;
  }

  pendingStart = true;
  attachUnlockListeners();
  void prepareAmbientAudio();
}

export function resumeAmbientAudioIfWanted() {
  if (!wantsPlaying || isPlaying) return;
  if (player && playerReady) {
    player.unMute?.();
    player.setVolume(70);
    player.playVideo();
  }
}

export function stopAmbientAudio() {
  wantsPlaying = false;
  pendingStart = false;
  detachUnlockListeners();
  player?.pauseVideo();
  isPlaying = false;
  notify();
}

export function toggleAmbientAudio() {
  if (isPlaying) stopAmbientAudio();
  else startAmbientAudio();
}

export function subscribeAmbientAudio(listener: AudioListener) {
  listeners.add(listener);
  listener(isPlaying);
  return () => listeners.delete(listener);
}
