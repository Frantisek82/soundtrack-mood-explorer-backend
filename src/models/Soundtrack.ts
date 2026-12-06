import mongoose from "mongoose";

const { Schema, models } = mongoose;

/** A selected recording, optionally associated with a screen or stage work. */
const SoundtrackSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    // Empty for standalone cinematic music and stage-only recordings.
    movie: { type: String, default: "", trim: true },
    composer: { type: String, required: true, trim: true },
    moods: { type: [String], default: [] },
    spotifyTrackId: { type: String, default: null },
    artist: { type: String, default: "", trim: true },
    sourceKind: { type: String, enum: ["screen", "cinematic", "stage"], default: "screen" },
    sourceWork: { type: String, default: "", trim: true },
  },
  { timestamps: true },
);

export default models.Soundtrack || mongoose.model("Soundtrack", SoundtrackSchema);
