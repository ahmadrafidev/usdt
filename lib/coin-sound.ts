let clip: HTMLAudioElement | null = null;

function audio() {
  if (typeof window === "undefined") return null;
  clip ??= new Audio("/coin-flip.mp3");
  clip.preload = "auto";
  return clip;
}

/** Plays a recorded coin toss. */
export function playCoinFlip() {
  const sound = audio();
  if (!sound) return;
  sound.currentTime = 0;
  void sound.play().catch(() => {
    // Autoplay can fail before a user gesture; the next click retries.
  });
}
