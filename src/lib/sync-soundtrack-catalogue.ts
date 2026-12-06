export type CatalogueRecord = {
  title: string;
  movie: string;
  composer: string;
  moods: string[];
  spotifyTrackId: string;
  artist: string;
  sourceKind: string;
  sourceWork?: string;
};

export type StoredSoundtrack = { _id: unknown; [key: string]: unknown };

export type CatalogueStore = {
  find: (filter: Record<string, unknown>) => Promise<StoredSoundtrack[]>;
  create: (record: CatalogueRecord) => Promise<unknown>;
  update: (id: unknown, record: CatalogueRecord) => Promise<unknown>;
};

export class CatalogueConflictError extends Error {}

/** Plan all matches before writing; never merge different Spotify recordings. */
export async function syncSoundtrackCatalogue(
  catalogue: CatalogueRecord[],
  store: CatalogueStore,
) {
  const seen = new Set<string>();
  const claimed = new Set<string>();
  const plan: { record: CatalogueRecord; existing?: StoredSoundtrack }[] = [];

  for (const record of catalogue) {
    if (seen.has(record.spotifyTrackId)) {
      throw new CatalogueConflictError(`Duplicate catalogue ID: ${record.spotifyTrackId}`);
    }
    seen.add(record.spotifyTrackId);
    let matches = await store.find({ spotifyTrackId: record.spotifyTrackId });
    if (matches.length === 0) {
      // Upgrade a legacy record only when it has no Spotify ID. A different
      // nonempty ID represents a distinct recording, even with the same title.
      matches = await store.find({
        title: record.title,
        movie: record.movie,
        composer: record.composer,
        $or: [{ spotifyTrackId: null }, { spotifyTrackId: "" }],
      });
    }
    if (matches.length > 1) {
      throw new CatalogueConflictError(`Ambiguous database match: ${record.spotifyTrackId}`);
    }
    const existing = matches[0];
    if (existing) {
      const id = String(existing._id);
      if (claimed.has(id)) {
        throw new CatalogueConflictError(`Database record matched twice: ${id}`);
      }
      claimed.add(id);
    }
    plan.push({ record, existing });
  }

  for (const { record, existing } of plan) {
    if (!existing) {
      await store.create(record);
      continue;
    }
    const changed = Object.entries(record).some(
      ([key, value]) => JSON.stringify(existing[key]) !== JSON.stringify(value),
    );
    if (changed) await store.update(existing._id, record);
  }
}
