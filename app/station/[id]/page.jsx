import React from "react";
import { notFound } from "next/navigation";
import { radioStations } from "@/components/radioStations";
import StationPlaying from "@/components/StationPlaying";
import StationPlayer from "@/components/StationPlayer";
import MoreRadios from "@/components/MoreRadios";
import "@/assets/styles/station.css";

const findStation = (id) =>
  radioStations.find((station) => station.id === parseInt(id, 10));

export function generateStaticParams() {
  return radioStations.map((station) => ({ id: String(station.id) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const station = findStation(id);
  if (!station) return {};

  const title = station.pageTitle ?? `${station.name} | Listen Live`;
  const { description, socialImage } = station;
  const url = `/station/${station.id}`;
  const image = socialImage ?? {
    url: station.logo,
    width: 326,
    height: 300,
    alt: `${station.name} logo`,
  };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: [image], type: "website" },
    twitter: {
      card: socialImage ? "summary_large_image" : "summary",
      title,
      description,
      images: [image],
    },
  };
}

const StationDetail = async ({ params }) => {
  const { id } = await params;
  const station = findStation(id);
  if (!station) notFound();

  return (
    <div className="station-details">
      <h1 className="station-name">{station.name}</h1>
      <img
        src={station.logo}
        alt={`${station.name} logo`}
        className="station-logo"
      />
      <p className="station-description">{station.description}</p>
      <StationPlaying key={`song-${station.id}`} station={station} />
      <StationPlayer key={`player-${station.id}`} station={station} />
      <MoreRadios mainStationId={station.id} radioStations={radioStations} />
    </div>
  );
};

export default StationDetail;
