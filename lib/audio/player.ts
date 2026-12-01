import { createAudioPlayer, type AudioPlayer } from "expo-audio";

type PlaybackMetadata = {
  title: string;
  artist: string;
  live: boolean;
};

let sharedPlayer: AudioPlayer | null = null;

export function getPlayer(): AudioPlayer {
  if (!sharedPlayer) {
    sharedPlayer = createAudioPlayer(null, { updateInterval: 500 });
  }
  return sharedPlayer;
}

export function play(
  url: string,
  { title, artist, live }: PlaybackMetadata
): void {
  const player = getPlayer();
  player.pause();
  player.replace(url);
  player.setActiveForLockScreen(
    true,
    { title, artist, albumTitle: "رفيقك نحو الالتزام" },
    { isLiveStream: live }
  );
  player.play();
}

export function pause(): void {
  getPlayer().pause();
}

export function resume(): void {
  getPlayer().play();
}

export function stop(): void {
  const player = getPlayer();
  player.pause();
  void player.seekTo(0).catch(() => undefined);
  player.clearLockScreenControls();
}
