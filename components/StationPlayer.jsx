"use client"; // Client Component

import React, { useEffect, useRef, useState } from "react";

const SLOW_MS = 8000; // No sound for this long counts as slow or dropped.
const STABLE_MS = 30000; // Playing for this long counts as recovered.
const RETRY_DELAYS_MS = [2000, 4000, 8000, 16000, 30000, 30000, 30000, 30000];

const MESSAGES = {
  slow: "The stream is taking longer than usual to start.",
  failed: "We couldn't connect to the stream.",
  reconnecting: "The connection dropped. Reconnecting…",
};

const StationPlayer = ({ station }) => {
  const audioRef = useRef(null);
  const actionsRef = useRef({});
  const [status, setStatus] = useState("ready");

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio.getAttribute("src")) audio.src = station.liveStreamUrl;
    let wanted = false; // The listener pressed Play and has not paused.
    let hasPlayed = false;
    let attempts = 0;
    let silenceTimer;
    let retryTimer;
    let stableTimer;

    const clearTimers = () => {
      clearTimeout(silenceTimer);
      clearTimeout(retryTimer);
      clearTimeout(stableTimer);
    };

    const watchForSilence = () => {
      clearTimeout(silenceTimer);
      silenceTimer = setTimeout(() => {
        if (hasPlayed) scheduleReconnect();
        else setStatus("slow");
      }, SLOW_MS);
    };

    // Reloads the one audio element, so two streams can never play together.
    const connect = () => {
      clearTimers();
      wanted = true;
      audio.load();
      watchForSilence();
      audio.play().catch((error) => {
        // The browser wants a tap first. Other failures raise "error".
        if (error.name === "NotAllowedError") fail();
      });
    };

    const fail = () => {
      clearTimers();
      wanted = false;
      setStatus("failed");
    };

    const scheduleReconnect = () => {
      clearTimers();
      if (attempts >= RETRY_DELAYS_MS.length) {
        fail();
        return;
      }
      setStatus("reconnecting");
      retryTimer = setTimeout(connect, RETRY_DELAYS_MS[attempts]);
      attempts += 1;
    };

    const stop = () => {
      clearTimers();
      wanted = false;
      setStatus("ready");
    };

    const onPlay = () => {
      wanted = true;
      watchForSilence();
    };
    const onPlaying = () => {
      clearTimers();
      hasPlayed = true;
      setStatus("playing");
      stableTimer = setTimeout(() => {
        attempts = 0;
      }, STABLE_MS);
    };
    const onWaiting = () => {
      if (!wanted) return;
      clearTimeout(stableTimer);
      watchForSilence();
    };
    const onPause = () => {
      // Browsers also send "pause" when a stream ends or is reloaded.
      if (audio.ended || audio.error || !audio.paused) return;
      stop();
    };
    const onLost = () => {
      if (!wanted) return;
      if (hasPlayed) scheduleReconnect();
      else fail();
    };
    const onOnline = () => {
      if (wanted && hasPlayed && audio.readyState < 3) connect();
    };

    actionsRef.current = {
      retry: () => {
        attempts = 0;
        setStatus(hasPlayed ? "reconnecting" : "loading");
        connect();
      },
      stop: () => {
        audio.pause();
        stop();
      },
    };

    audio.addEventListener("play", onPlay);
    audio.addEventListener("playing", onPlaying);
    audio.addEventListener("waiting", onWaiting);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onLost);
    audio.addEventListener("error", onLost);
    window.addEventListener("online", onOnline);

    return () => {
      clearTimers();
      wanted = false;
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("playing", onPlaying);
      audio.removeEventListener("waiting", onWaiting);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onLost);
      audio.removeEventListener("error", onLost);
      window.removeEventListener("online", onOnline);
      // Close the connection too: a paused stream would keep downloading.
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    };
  }, [station]);

  const message = MESSAGES[status];

  return (
    <>
      <audio
        ref={audioRef}
        controls
        preload="none"
        src={station.liveStreamUrl}
        className="station-audio"
        aria-label={`${station.name} live player`}
      >
        Your browser does not support the audio element.
      </audio>
      <div role="status">
        {message && <p className="player-message">{message}</p>}
      </div>
      {message && (
        <div className="player-actions">
          <button type="button" onClick={() => actionsRef.current.retry()}>
            Retry
          </button>
          {status === "reconnecting" && (
            <button type="button" onClick={() => actionsRef.current.stop()}>
              Stop
            </button>
          )}
          <a href={station.liveStreamUrl}>Open the stream directly</a>
        </div>
      )}
    </>
  );
};

export default StationPlayer;
