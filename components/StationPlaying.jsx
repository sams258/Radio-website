"use client"; // Client Component

import React from "react";
import useNowPlaying from "@/components/useNowPlaying";
import styles from "../assets/styles/StationPlaying.module.css"; // Import CSS using Next.js's CSS modules

const StationPlaying = ({ station }) => {
  const title = useNowPlaying(station, { poll: true }) ?? "Live stream";

  return (
    <div className={styles.stationPlaying}>
      {/* The key restarts the fade-in when the song changes. */}
      <span key={title} className={`${styles.stationSong} ${styles.fadeIn}`}>
        {title}
      </span>
    </div>
  );
};

export default StationPlaying;
