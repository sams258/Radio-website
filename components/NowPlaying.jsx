// components/NowPlaying.jsx
"use client"; // Client Component

import React from "react";
import useNowPlaying from "@/components/useNowPlaying";

const NowPlaying = ({ station }) => {
  const title = useNowPlaying(station);

  return (
    <div className="now-playing">
      <span>{title ?? "Live stream"}</span>
    </div>
  );
};

export default NowPlaying;
