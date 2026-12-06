// A recorded call played in the page (RERP-5.27): the browser's own player, full width, nothing
// loaded until play is pressed (`preload="none"`: each play is read from the PBX), and no
// «download» in its menu — the sound is listened to, not kept (decision 026).
export type AudioPlayerProps = {
  src: string;
  /** What the player is, for screen readers: «مکالمه داخلی ۱۰۹». */
  label: string;
};

export function AudioPlayer({ src, label }: AudioPlayerProps) {
  return (
    <audio
      controls
      preload="none"
      controlsList="nodownload noplaybackrate"
      aria-label={label}
      src={src}
      style={{ inlineSize: "100%", display: "block" }}
    />
  );
}
