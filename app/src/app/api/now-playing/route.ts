import { NextResponse, type NextRequest } from "next/server";
import { readIcyTitle, readWxpnTitle } from "@/lib/radio/now-playing";
import { splitSong } from "@/lib/radio/song-title";
import { stationById } from "@/lib/radio/station-by-id";

export async function GET(request: NextRequest) {
  const station = stationById(request.nextUrl.searchParams.get("id"));
  if (!station) return NextResponse.json({ error: "Unknown station" }, { status: 404 });

  const title = station.streamUrl.includes("xpn.org")
    ? ((await readWxpnTitle()) ?? (await readIcyTitle(station.streamUrl)))
    : await readIcyTitle(station.streamUrl);

  return NextResponse.json({ song: splitSong(title, station.name) }, { headers: { "Cache-Control": "no-store" } });
}
