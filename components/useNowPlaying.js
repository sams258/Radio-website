"use client";

import { useEffect, useState } from "react";

const POLL_MS = 60000;
const REQUEST_TIMEOUT_MS = 10000;
const STALE_AFTER_MS = 180000;
const OLDEST_SONG_MS = 1200000; // A song that began 20 minutes ago is over.

// Returns the current song, or null when it is unknown. Song information is
// optional: a slow or broken feed must never look like a broken station.
export default function useNowPlaying(station, { poll = false } = {}) {
  const [title, setTitle] = useState(null);

  useEffect(() => {
    let active = true;
    let lastSuccess = 0;
    let controller;

    const refresh = async () => {
      controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
      try {
        const response = await fetch(
          `https://${station.server}.shoutca.st/recentfeed/${station.username}/json/`,
          { signal: controller.signal }
        );
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        if (!active) return;
        lastSuccess = Date.now();
        const song = data.items?.[0];
        const isOld =
          song?.date && Date.now() - song.date * 1000 > OLDEST_SONG_MS;
        setTitle(isOld ? null : song?.title || null);
      } catch (error) {
        if (!active) return;
        console.warn("Now playing is unavailable:", error);
        // Keep the last title through a short failure, then hide it.
        if (Date.now() - lastSuccess > STALE_AFTER_MS) setTitle(null);
      } finally {
        clearTimeout(timeout);
      }
    };

    refresh();
    const interval = poll ? setInterval(refresh, POLL_MS) : undefined;

    return () => {
      active = false;
      clearInterval(interval);
      controller?.abort();
    };
  }, [station, poll]);

  return title;
}
