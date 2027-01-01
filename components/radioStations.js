// components/radioStations.js
export const radioStations = [
  {
    id: 1,
    name: "LBI Radio - Lebanon",
    logo: "/images/lbi-radio-logo-1.png",
    liveStreamUrl: "https://live.lbiradio.com/listen/station_1/1?type=http&amp;nocache=91",
    pageTitle: "LBI Radio Lebanon | Listen Live to Arabic and Lebanese Hits",
    description:
      "Listen live to LBI Radio from Beirut, Lebanon. We’ve played Arabic and Lebanese hits since August 2011. Press Play to listen in your browser.",
    socialImage: {
      url: "/og-image.jpg",
      width: 1200,
      height: 630,
      alt: "LBI Radio logo",
    },
    username: "lbigroup",
    server: "andromeda",
  },
  {
    id: 2,
    name: "LBI Zaman",
    logo: "/images/lbi-zaman.png",
    liveStreamUrl: "https://lbizaman-lbnet2.radioca.st/stream?type=http&amp;nocache=91",
    description: "This is LBI Zaman, your favorite TARAB radio.",
    username: "lbizaman",
    server: "dione",
  },
  {
    id: 3,
    name: "LBI Oldies",
    logo: "/images/lbi-oldies.png",
    liveStreamUrl: "https://lbioldies-lbnet2.radioca.st/stream?type=http&amp;nocache=91",
    description: "This is LBI Oldies, playing 80s & 90s hits.",
    username: "lbioldies",
    server: "dione",
  },
  {
    id: 4,
    name: "LBI Hits",
    logo: "/images/lbi-hits.png",
    liveStreamUrl: "https://lbihits-lbnet2.radioca.st/stream?type=http&amp;nocache=91",
    description: "This is LBI Hits, playing hits from today and yesterday.",
    username: "lbihits",
    server: "dione",
  },

];
