"use client";

import { useEffect, useState } from "react";
import Equalizer from "@/components/Equalizer";

type NowPlayingData = {
  configured: boolean;
  isPlaying: boolean;
  title?: string;
  artist?: string;
  album?: string;
  albumImageUrl?: string;
  songUrl?: string;
  progressMs?: number;
  durationMs?: number;
  playedAt?: string;
  error?: string;
};

function formatTime(ms?: number): string {
  if (!ms || ms <= 0) return "0:00";
  const totalSeconds = Math.floor(ms / 1000);
  return `${Math.floor(totalSeconds / 60)}:${String(totalSeconds % 60).padStart(2, "0")}`;
}

export default function NowPlaying() {
  const [data, setData] = useState<NowPlayingData | null>(null);

  useEffect(() => {
    let cancelled = false;
    const fetchNowPlaying = async () => {
      try {
        const res = await fetch("/api/now-playing", { cache: "no-store" });
        if (!res.ok || cancelled) return;
        setData((await res.json()) as NowPlayingData);
      } catch {
        // Keep the previous state (or the placeholder) on a transient failure.
      }
    };
    fetchNowPlaying();
    const interval = setInterval(fetchNowPlaying, 30000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  // Loading: neutral placeholder, no invented track.
  if (!data) {
    return (
      <div className="p-6 md:p-8 bg-white dark:bg-slate-900 rounded-2xl border border-purple-100 dark:border-slate-800 shadow-md flex items-center gap-5">
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl bg-gradient-to-br from-purple-200 via-indigo-200 to-amber-200 dark:from-slate-800 dark:to-slate-700 shrink-0 animate-pulse" />
        <div>
          <p className="text-sm font-bold tracking-[0.2em] uppercase text-purple-600 dark:text-purple-400 mb-1">
            Now Playing
          </p>
          <p className="text-gray-600 dark:text-slate-400 text-lg">Tuning in…</p>
        </div>
      </div>
    );
  }

  // Spotify not configured yet: tasteful placeholder, no error stack.
  if (!data.configured) {
    return (
      <div className="p-6 md:p-8 bg-white dark:bg-slate-900 rounded-2xl border border-purple-100 dark:border-slate-800 shadow-md flex flex-col sm:flex-row sm:items-center gap-5">
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl bg-gradient-to-br from-purple-600 via-indigo-600 to-amber-600 shrink-0 flex items-center justify-center">
          <span className="text-3xl" aria-hidden="true">
            ♪
          </span>
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold tracking-[0.2em] uppercase text-purple-600 dark:text-purple-400 mb-1">
            Now Playing
          </p>
          <p className="text-gray-900 dark:text-white text-lg font-semibold">
            Connect Spotify to see what&apos;s playing
          </p>
          <p className="text-gray-600 dark:text-slate-400">
            Once it&apos;s live, this card shows the track playing right now — or the last one played.
          </p>
        </div>
        <a
          href="https://open.spotify.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-600 text-white rounded-full font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all shrink-0"
        >
          Open Spotify
        </a>
      </div>
    );
  }

  // Configured but no track available (e.g. Spotify unreachable / no history).
  if (!data.title) {
    return (
      <div className="p-6 md:p-8 bg-white dark:bg-slate-900 rounded-2xl border border-purple-100 dark:border-slate-800 shadow-md flex items-center gap-5">
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl bg-gradient-to-br from-purple-200 via-indigo-200 to-amber-200 dark:from-slate-800 dark:to-slate-700 shrink-0" />
        <div>
          <p className="text-sm font-bold tracking-[0.2em] uppercase text-purple-600 dark:text-purple-400 mb-1">
            Now Playing
          </p>
          <p className="text-gray-600 dark:text-slate-400 text-lg">
            Nothing playing right now — check back soon.
          </p>
        </div>
      </div>
    );
  }

  const progress =
    data.isPlaying && data.durationMs && data.durationMs > 0
      ? Math.min(100, Math.max(0, ((data.progressMs ?? 0) / data.durationMs) * 100))
      : 0;

  return (
    <div className="p-6 md:p-8 bg-white dark:bg-slate-900 rounded-2xl border border-purple-100 dark:border-slate-800 shadow-md flex flex-col sm:flex-row sm:items-center gap-5">
      {data.albumImageUrl ? (
        // Plain img: Spotify album art is an external URL with no fixed domain allow-list.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={data.albumImageUrl}
          alt={data.album ? `${data.album} album art` : "Album art"}
          className="w-16 h-16 md:w-20 md:h-20 rounded-xl object-cover shadow-md shrink-0"
        />
      ) : (
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl bg-gradient-to-br from-purple-600 via-indigo-600 to-amber-600 shrink-0 flex items-center justify-center">
          <span className="text-3xl text-white" aria-hidden="true">
            ♪
          </span>
        </div>
      )}

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-1">
          {data.isPlaying ? (
            <>
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
              <p className="text-sm font-bold tracking-[0.2em] uppercase text-green-600 dark:text-green-400">
                Now Playing
              </p>
              <Equalizer />
            </>
          ) : (
            <p className="text-sm font-bold tracking-[0.2em] uppercase text-purple-600 dark:text-purple-400">
              Last played
            </p>
          )}
        </div>

        <p className="text-gray-900 dark:text-white text-xl font-bold truncate">
          {data.songUrl ? (
            <a href={data.songUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
              {data.title}
            </a>
          ) : (
            data.title
          )}
        </p>
        <p className="text-gray-600 dark:text-slate-400 truncate">
          {data.artist}
          {data.album ? ` — ${data.album}` : ""}
        </p>

        {data.isPlaying && data.durationMs ? (
          <div className="mt-3">
            <div className="h-1.5 rounded-full bg-purple-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-600 transition-all duration-1000"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 dark:text-slate-500 mt-1">
              {formatTime(data.progressMs)} / {formatTime(data.durationMs)}
            </p>
          </div>
        ) : null}
      </div>

      {data.songUrl ? (
        <a
          href={data.songUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-600 text-white rounded-full font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all shrink-0"
        >
          Listen on Spotify
        </a>
      ) : null}
    </div>
  );
}
