import { radioStations } from "@/components/radioStations";
import { siteUrl } from "@/components/site";

// /contact is left out until that page has real content.
export default function sitemap() {
  return [
    { url: siteUrl },
    ...radioStations.map((station) => ({
      url: `${siteUrl}/station/${station.id}`,
    })),
    { url: `${siteUrl}/about` },
  ];
}
