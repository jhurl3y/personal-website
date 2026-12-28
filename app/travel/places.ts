import type regions from "./countries.json";
import { HERO_IMAGES } from "../../utils/constants";

export type Country = keyof typeof regions;
export type Place = {
  code: Country;
  regional?: boolean;
  name: string;
  lat: number;
  lon: number;
  caption: string;
  src?: string;
  alt?: string;
  albums: [string, string][];
  story?: string;
};
const photo = (folder: string, id: number) =>
  "https://d3sh7ah1ts7yf7.cloudfront.net/blog/" + folder + "/" + id + ".jpeg";

export const places: Place[] = [
  {
    code: "PER",
    name: "Peru",
    lat: -13.4,
    lon: -72.55,
    caption: "Humantay Lake",
    src: photo("salkantay", 26),
    alt: "Turquoise water below a glacier on the Salkantay trek",
    albums: [
      ["Salkantay", "salkantay"],
      ["Lima", "lima"],
    ],
    story: "salkantay",
  },
  {
    code: "BOL",
    name: "Bolivia",
    lat: -20.5,
    lon: -67.5,
    caption: "Salar de Uyuni",
    src: HERO_IMAGES[7].desktopSrc,
    alt: HERO_IMAGES[7].alt,
    albums: [["Bolivia", "bolivia"]],
    story: "bolivia",
  },
  {
    code: "CHL",
    name: "Chile",
    lat: -33.45,
    lon: -70.67,
    caption: "Santiago at dusk",
    src: photo("chile_and_argentina", 21),
    alt: "The last light over the city",
    albums: [["Chile & Argentina", "chile-and-argentina"]],
  },
  {
    code: "ARG",
    name: "Argentina",
    lat: -34.61,
    lon: -58.38,
    caption: "Buenos Aires",
    src: photo("chile_and_argentina", 81),
    alt: "Lights along the waterfront reflected in the harbour",
    albums: [["Chile & Argentina", "chile-and-argentina"]],
  },
  {
    code: "ZAF",
    name: "South Africa",
    lat: -33.96,
    lon: 18.41,
    caption: "Table Mountain",
    src: HERO_IMAGES[0].desktopSrc,
    alt: HERO_IMAGES[0].alt,
    albums: [["Cape Town", "cape-town"]],
  },
  {
    code: "IRL",
    name: "Ireland",
    lat: 53.27,
    lon: -9.05,
    caption: "Home in Galway",
    src: "/static/assets/images/about.webp",
    alt: "A few memories of hurling, travel and graduation",
    albums: [],
  },
  {
    code: "USA",
    name: "United States",
    lat: 37.75,
    lon: -119.6,
    caption: "Yosemite Valley",
    src: photo("yosemite", 25),
    alt: "A view across the valley from high above the trees",
    albums: [
      ["Yosemite", "yosemite"],
      ["New York", "new-york"],
      ["DC & Nashville", "dc-and-nashville"],
      ["Life lately", "life-lately"],
    ],
    story: "yosemite",
  },

  {
    code: "AUS",
    name: "Australia",
    lat: -26.84,
    lon: 152.96,
    caption: "Australia Zoo, Queensland",
    albums: [],
  },
  {
    code: "VNM",
    name: "Vietnam",
    lat: 16.05,
    lon: 108.2,
    caption: "Vietnam · May 2025",
    albums: [],
  },
  {
    code: "THA",
    name: "Thailand",
    lat: 13.76,
    lon: 100.5,
    caption: "Thailand · May 2025",
    albums: [],
  },
  {
    code: "ESP",
    name: "Spain",
    lat: 41.39,
    lon: 2.17,
    caption: "Barcelona · 2026",
    albums: [],
  },
];

// Dated memories are a separate sequence. A country can have multiple stops.
export type Memory = { year: number; title: string; place: Place };
function memory(
  year: number,
  code: Country,
  title: string,
  updates: Partial<Place> = {}
): Memory {
  const place = places.find((p) => p.code === code)!;
  return { year, title, place: { ...place, ...updates } };
}
export const memories = [
  memory(2016, "IRL", "Interrailing", {
    src: undefined,
    caption: "Europe by train",
    name: "Interrailing",
    regional: true,
    lat: 49,
    lon: 10,
  }),
  memory(2021, "USA", "San Francisco", {
    lat: 37.77,
    lon: -122.42,
    src: HERO_IMAGES[8].desktopSrc,
    alt: HERO_IMAGES[8].alt,
    caption: "San Francisco",
    story: undefined,
    albums: [["Life lately", "life-lately"]],
  }),
  memory(2023, "USA", "Yosemite", {
    albums: [["Yosemite", "yosemite"]],
  }),
  memory(2024, "AUS", "Queensland"),
  memory(2024, "PER", "Peru"),
  memory(2024, "BOL", "Bolivia"),
  memory(2024, "CHL", "Santiago"),
  memory(2024, "ARG", "Buenos Aires"),
  memory(2025, "VNM", "Vietnam"),
  memory(2025, "THA", "Thailand"),
  memory(2026, "IRL", "Galway & Derry", {
    caption: "A trip home",
    src: undefined,
  }),
  memory(2026, "ESP", "Barcelona"),
];

export function memoryKey({ year, place }: Memory) {
  return year + "-" + (place.regional ? "europe" : place.code.toLowerCase());
}
export function fromHash(hash: string) {
  const key = hash.replace(/^#/, "").toLowerCase();
  return (
    memories.find((m) => memoryKey(m) === key)?.place ??
    places.find((p) => p.code.toLowerCase() === key) ??
    places[0]
  );
}

export function timelineIndex(place: Place) {
  const exact = memories.findIndex((m) => m.place === place);
  if (exact >= 0) return exact;
  return memories.findIndex(
    (m) =>
      !m.place.regional &&
      m.place.code === place.code &&
      m.place.lat === place.lat &&
      m.place.lon === place.lon
  );
}
