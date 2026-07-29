import musicData from "./music.json";
import topicsData from "./about-topics.json";

export type AboutTopicId = "musique" | "it" | "sport";

export interface MusicTrack {
  id: string;
  captionFr: string;
  captionAr: string;
  artistFr: string;
  artistAr: string;
  src: string;
  coverArt: string;
}

export interface AboutTopic {
  id: AboutTopicId;
  labelFr: string;
  labelAr: string;
  titleFr: string;
  titleAr: string;
  bodyFr: string;
  bodyAr: string;
}

interface MusicTrackJson {
  id: string;
  nameFr: string;
  nameAr: string;
  artistFr?: string;
  artistAr?: string;
  audio: string;
  cover: string;
}

const MUSIC_ASSET_BASE = "/assets/music/";

/** Resolve a filename or absolute/remote path under /assets/music/. */
function musicAssetPath(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return MUSIC_ASSET_BASE;
  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://")
  ) {
    return trimmed;
  }
  return `${MUSIC_ASSET_BASE}${trimmed.replace(/^\.?\//, "")}`;
}

function normalizeTrack(track: MusicTrackJson): MusicTrack {
  return {
    id: track.id,
    captionFr: track.nameFr,
    captionAr: track.nameAr,
    artistFr: track.artistFr?.trim() || "",
    artistAr: track.artistAr?.trim() || track.artistFr?.trim() || "",
    src: musicAssetPath(track.audio),
    coverArt: musicAssetPath(track.cover),
  };
}

export const musicTracks: MusicTrack[] = (
  musicData.tracks as MusicTrackJson[]
).map(normalizeTrack);

export const aboutTopics: AboutTopic[] = topicsData.topics as AboutTopic[];
