import type { NextRequest } from "next/server";
import { stationById } from "@/lib/radio/station-by-id";

// Passes a station's audio through our own origin. That lets http streams play on an https page,
// and lets the page read the sound for the speakers, which a cross-origin stream would block.
// It only plays stations from our list, so it can't be used to fetch anything else.
export async function GET(request: NextRequest) {
  const station = stationById(request.nextUrl.searchParams.get("id"));
  if (!station) return new Response("Unknown station", { status: 404 });

  try {
    const upstream = await fetch(station.streamUrl, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; ParadigmBoombox/1.0)", Accept: "*/*" },
      signal: request.signal,
      cache: "no-store",
    });
    if (!upstream.ok || !upstream.body) return new Response("Station is off air", { status: 502 });

    return new Response(upstream.body, {
      headers: {
        "Content-Type": upstream.headers.get("content-type") ?? "audio/mpeg",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Station is off air", { status: 502 });
  }
}
