import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type SpotifyImage = { url: string; width?: number; height?: number };
type SpotifyArtist = { name: string };
type SpotifyTrack = {
  name: string;
  artists?: SpotifyArtist[];
  album?: { name?: string; images?: SpotifyImage[] };
  external_urls?: { spotify?: string };
  duration_ms?: number;
};

function largestImage(images?: SpotifyImage[]): string | undefined {
  if (!images || images.length === 0) return undefined;
  const sorted = [...images].sort((a, b) => (b.width ?? 0) - (a.width ?? 0));
  return sorted[0]?.url;
}

function trackPayload(track: SpotifyTrack) {
  return {
    title: track.name,
    artist: (track.artists ?? []).map((a) => a.name).join(", "),
    album: track.album?.name ?? "",
    albumImageUrl: largestImage(track.album?.images),
    songUrl: track.external_urls?.spotify ?? "",
  };
}

export async function GET() {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    return NextResponse.json({ configured: false, isPlaying: false });
  }

  try {
    // Exchange the refresh token for a short-lived access token.
    const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: refreshToken,
      }),
      cache: "no-store",
    });

    if (!tokenRes.ok) {
      return NextResponse.json({ configured: true, isPlaying: false, error: "unavailable" });
    }

    const tokenData = (await tokenRes.json()) as { access_token?: string };
    const accessToken = tokenData.access_token;
    if (!accessToken) {
      return NextResponse.json({ configured: true, isPlaying: false, error: "unavailable" });
    }

    const authHeaders = { Authorization: `Bearer ${accessToken}` };

    // Currently playing.
    const nowRes = await fetch("https://api.spotify.com/v1/me/player/currently-playing", {
      headers: authHeaders,
      cache: "no-store",
    });

    if (nowRes.status === 200) {
      const nowData = (await nowRes.json()) as {
        is_playing?: boolean;
        item?: (SpotifyTrack & { type?: string }) | null;
        progress_ms?: number;
      };
      const item = nowData.item;
      if (nowData.is_playing && item && item.type === "track") {
        return NextResponse.json({
          configured: true,
          isPlaying: true,
          ...trackPayload(item),
          progressMs: nowData.progress_ms ?? 0,
          durationMs: item.duration_ms ?? 0,
        });
      }
    }

    // Not playing (or nothing playing): fall back to the most recent track.
    const recentRes = await fetch(
      "https://api.spotify.com/v1/me/player/recently-played?limit=1",
      { headers: authHeaders, cache: "no-store" }
    );

    if (recentRes.ok) {
      const recentData = (await recentRes.json()) as {
        items?: { track?: SpotifyTrack; played_at?: string }[];
      };
      const latest = recentData.items?.[0];
      if (latest?.track) {
        return NextResponse.json({
          configured: true,
          isPlaying: false,
          ...trackPayload(latest.track),
          playedAt: latest.played_at ?? "",
        });
      }
    }

    return NextResponse.json({ configured: true, isPlaying: false, error: "unavailable" });
  } catch {
    return NextResponse.json({ configured: true, isPlaying: false, error: "unavailable" });
  }
}
