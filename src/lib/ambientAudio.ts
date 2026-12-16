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
      PlayerState: { ENDED: number };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YouTubePlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (volume: number) => void;
  destroy: () => void;
}

let player: YouTubePlayer | null = null;
let isPlaying = false;
let playerReady = false;
let pendingStart = false;
const listeners = new Set<AudioListener>();

function notify() {
  listeners.forEach((listener) => listener(isPlaying));
}

function loadYouTubeApi(): Promise<void> {
  if (window.YT?.Player) return Promise.resolve();

  return new Promise((resolve) => {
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
}

function createHiddenPlayer() {
  if (player || !window.YT?.Player) return;

  let host = document.getElementById("mangal-rang-player");
  if (!host) {
    host = document.createElement("div");
    host.id = "mangal-rang-player";
    host.style.position = "fixed";
    host.style.width = "1px";
    host.style.height = "1px";
    host.style.left = "-20px";
    host.style.bottom = "-20px";
    host.style.pointerEvents = "none";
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
      playsinline: 1,
      rel: 0,
      playlist: "uYNUNqeDjaY",
    },
    events: {
      onReady: (event) => {
        playerReady = true;
        event.target.setVolume(70);
        if (pendingStart) {
          pendingStart = false;
          void startAmbientAudio();
        }
      },
      onStateChange: (event) => {
        if (event.data === window.YT?.PlayerState.ENDED) {
          player?.playVideo();
        }
      },
    },
  });
}

export async function startAmbientAudio() {
  if (!playerReady) {
    pendingStart = true;
    await loadYouTubeApi();
    createHiddenPlayer();
    return;
  }

  player?.playVideo();
  isPlaying = true;
  notify();
}

export function stopAmbientAudio() {
  player?.pauseVideo();
  isPlaying = false;
  notify();
}

export function toggleAmbientAudio() {
  if (isPlaying) stopAmbientAudio();
  else void startAmbientAudio();
}

export function subscribeAmbientAudio(listener: AudioListener) {
  listeners.add(listener);
  listener(isPlaying);
  return () => listeners.delete(listener);
}
