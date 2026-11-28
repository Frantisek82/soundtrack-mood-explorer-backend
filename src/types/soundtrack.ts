export type Soundtrack = {
  _id: string;
  title: string;
  movie: string;
  composer: string;
  moods: string[];
  spotifyTrackId?: string | null;
  artist?: string;
  sourceKind?: "screen" | "cinematic" | "stage";
  sourceWork?: string;
};
