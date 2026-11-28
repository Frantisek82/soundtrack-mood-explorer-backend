import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Soundtrack from "@/models/Soundtrack";
import { soundtrackCatalogue } from "@/data/soundtrack-catalogue";
import {
  CatalogueConflictError,
  syncSoundtrackCatalogue,
  type StoredSoundtrack,
} from "@/lib/sync-soundtrack-catalogue";

export async function POST() {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  try {
    await connectDB();
    await syncSoundtrackCatalogue(soundtrackCatalogue, {
      find: async (filter) =>
        (await Soundtrack.find(filter).limit(2).lean()) as unknown as StoredSoundtrack[],
      create: async (record) => Soundtrack.create(record),
      update: async (id, record) =>
        Soundtrack.findByIdAndUpdate(id, { $set: record }, { runValidators: true }),
    });
    return NextResponse.json({ message: "Database seeded" });
  } catch (error) {
    if (error instanceof CatalogueConflictError) {
      return NextResponse.json({ message: error.message }, { status: 409 });
    }
    console.error("POST /seed error:", error);
    return NextResponse.json({ message: "Failed to seed database" }, { status: 500 });
  }
}
