import { describe, expect, it, vi } from "vitest";
import { soundtrackCatalogue } from "@/data/soundtrack-catalogue";
import { POST } from "@/app/api/seed/route";
import * as database from "@/lib/db";
import Favorite from "@/models/Favorite";
import Playlist from "@/models/Playlist";
import Soundtrack from "@/models/Soundtrack";
import User from "@/models/User";

const entry = soundtrackCatalogue[0];

describe("POST /api/seed", () => {
  it("contains exactly 239 unique selected recordings", () => {
    expect(soundtrackCatalogue).toHaveLength(239);
    expect(new Set(soundtrackCatalogue.map((track) => track.spotifyTrackId)).size).toBe(239);
    const ids = new Set(soundtrackCatalogue.map((track) => track.spotifyTrackId));
    for (const id of ["3WoSJF85H0qywD4qLp4HDd", "1elGwF4VwkwglV4nCBPJtv", "6VO8AZfKYsSXoDExVzKsbj", "6jNFXIiJDOvSzFqQOk0Gt9", "08QaHlMPWuO5PUxjl61bXn"]) {
      expect(ids.has(id)).toBe(false);
    }
  });

  it("rejects production requests before connecting", async () => {
    const spy = vi.spyOn(database, "connectDB");
    vi.stubEnv("NODE_ENV", "production");
    try {
      const response = await POST();
      expect(response.status).toBe(403);
      expect(spy).not.toHaveBeenCalled();
    } finally {
      vi.unstubAllEnvs();
      spy.mockRestore();
    }
  });

  it("seeds all recordings, including standalone music, and is stable on rerun", async () => {
    const response = await POST();
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ message: "Database seeded" });
    const before = await Soundtrack.find().sort({ spotifyTrackId: 1 }).lean();
    expect(before).toHaveLength(239);
    expect(before).toEqual(expect.arrayContaining(soundtrackCatalogue.map((track) => expect.objectContaining(track))));
    expect((await POST()).status).toBe(200);
    await expect(Soundtrack.find().sort({ spotifyTrackId: 1 }).lean()).resolves.toEqual(before);
  });

  it("updates metadata by Spotify ID while preserving its MongoDB ID", async () => {
    const existing = await Soundtrack.create({ ...entry, title: "Old title", moods: ["Old mood"] });
    expect((await POST()).status).toBe(200);
    const after = await Soundtrack.findById(existing._id);
    if (!after) throw new Error("Expected existing soundtrack to remain");
    expect(after).toMatchObject(entry);
    expect(after._id.toString()).toBe(existing._id.toString());
    expect(after.createdAt).toEqual(existing.createdAt);
    expect(await Soundtrack.countDocuments()).toBe(239);
  });

  it("upgrades a matching legacy record without a Spotify ID", async () => {
    const existing = await Soundtrack.create({ ...entry, spotifyTrackId: null });
    expect((await POST()).status).toBe(200);
    expect(await Soundtrack.findById(existing._id).lean()).toMatchObject(entry);
    expect(await Soundtrack.countDocuments()).toBe(239);
  });

  it("preserves a different recording with identical title, work and composer", async () => {
    const other = await Soundtrack.create({ ...entry, spotifyTrackId: "another-recording", moods: ["Custom"] });
    expect((await POST()).status).toBe(200);
    expect(await Soundtrack.findById(other._id).lean()).toEqual(other.toObject());
    expect(await Soundtrack.countDocuments()).toBe(240);
  });

  it("detects ambiguous IDs before changing any records", async () => {
    const duplicates = await Soundtrack.create([entry, entry]);
    expect((await POST()).status).toBe(409);
    expect(await Soundtrack.countDocuments()).toBe(2);
    for (const duplicate of duplicates) {
      expect(await Soundtrack.findById(duplicate._id).lean()).toEqual(duplicate.toObject());
    }
  });

  it("preserves Favorites and playlists referencing refreshed and retired tracks", async () => {
    const user = await User.create({ name: "Refresh Test", email: "refresh@example.com", password: "stored-password" });
    const existing = await Soundtrack.create({ ...entry, moods: ["Old mood"] });
    const retired = await Soundtrack.create({ title: "Retired recording", movie: "Old film", composer: "Composer", spotifyTrackId: "retired-track" });
    const favorites = await Favorite.create([
      { userId: user._id, soundtrackId: existing._id },
      { userId: user._id, soundtrackId: retired._id },
    ]);
    const playlist = await Playlist.create({ userId: user._id, name: "Saved", soundtracks: [existing._id, retired._id] });
    expect((await POST()).status).toBe(200);
    expect((await POST()).status).toBe(200);
    for (const favorite of favorites) {
      expect(await Favorite.findById(favorite._id).lean()).toEqual(favorite.toObject());
      const populated = await Favorite.findById(favorite._id).populate("soundtrackId");
      expect(populated.soundtrackId._id.toString()).toBe(favorite.soundtrackId.toString());
    }
    expect(await Playlist.findById(playlist._id).lean()).toEqual(playlist.toObject());
    const populated = await Playlist.findById(playlist._id).populate("soundtracks");
    expect(populated.soundtracks.map((track: { _id: { toString(): string } }) => track._id.toString())).toEqual([existing._id.toString(), retired._id.toString()]);
    expect(await Soundtrack.findById(retired._id).lean()).toEqual(retired.toObject());
  });
});
