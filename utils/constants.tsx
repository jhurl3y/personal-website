import { experienceStrings } from "./strings";

export const PAGES = ["home", "about", "projects", "experience", "contact"];

const DESKTOP =
  "https://hurley-site-images.s3-eu-west-1.amazonaws.com/minified_new/desktop/";

// Hero carousel manifest. Replaces the two bare id arrays (BACKGROUNDS /
// MOBILE_BACKGROUNDS), which carried no alt text and no locations.
//
// IMPORTANT: these describe the DESKTOP bucket, which is what the carousel
// renders. An earlier version described the mobile bucket by mistake - the two
// are unrelated photo sets, not crops of the same shots, so every location was
// wrong. `mobileSrc` is therefore NOT set: pairing them would put one photo's
// caption on a different photo.
//
// Alt text is written from the photographs themselves. Locations marked
// (unconfirmed) are my best read and need James to correct them.
export const HERO_IMAGES = [
  {
    id: "first",
    alt: "Standing on the edge of Table Mountain looking down over Table Bay and the city of Cape Town at dusk",
    location: "Table Mountain, Cape Town",
    coords: "33.9628\u00b0S  18.4098\u00b0E",
    focus: "42% 52%",
    desktopSrc: "/static/assets/images/first_image.webp",
  },
  {
    id: "one",
    alt: "On the sea wall at sunset, with the Pacific on one side and cliff-top apartment blocks running along the shoreline",
    location: "Miraflores, Lima",
    coords: "12.1219\u00b0S  77.0297\u00b0W",
    focus: "71% 50%",
    desktopSrc: `${DESKTOP}one.jpg`,
  },
  {
    id: "two",
    alt: "On a volcano summit ridge with three of us shoulder to shoulder and a steam plume rising behind",
    location: "Volcano summit, Andes",
    coords: "16.2940\u00b0S  71.4090\u00b0W",
    focus: "40% 50%",
    desktopSrc: `${DESKTOP}two.jpg`,
  },
  {
    id: "three",
    alt: "Beside a pale turquoise altiplano lagoon ringed by salt flats, with snow-capped volcanoes on the far shore",
    location: "Altiplano lagoon, Bolivia",
    coords: "22.5000\u00b0S  67.8000\u00b0W",
    focus: "51% 52%",
    desktopSrc: `${DESKTOP}three.jpg`,
  },
  {
    id: "four",
    alt: "Leaning on the stone wall at Cape Point beside the plaque marking the remains of a secret 1943 radar station, open ocean behind",
    location: "Cape Point, South Africa",
    coords: "34.3568\u00b0S  18.4970\u00b0E",
    focus: "55% 50%",
    desktopSrc: `${DESKTOP}four.jpg`,
  },
  {
    id: "five",
    alt: "On a restaurant balcony above the bay, mountains falling away to the water on both sides",
    location: "Cape Peninsula, South Africa",
    coords: "34.0500\u00b0S  18.3500\u00b0E",
    focus: "23% 50%",
    desktopSrc: `${DESKTOP}five.jpg`,
  },
  {
    id: "six",
    alt: "Above the closing hole at Pebble Beach, the fairway running down to the Pacific under low cloud",
    location: "Pebble Beach, California",
    coords: "36.5680\u00b0N 121.9500\u00b0W",
    focus: "14% 50%",
    desktopSrc: `${DESKTOP}six.jpg`,
  },
  {
    id: "seven",
    alt: "Standing on a railway line running dead straight across a salt flat, volcanoes on the horizon",
    location: "Salar de Uyuni, Bolivia",
    coords: "20.5000\u00b0S  67.5000\u00b0W",
    focus: "50% 50%",
    desktopSrc: `${DESKTOP}seven.jpg`,
  },
  {
    id: "streets",
    location: "San Francisco",
    coords: "37.7749°N 122.4194°W",
    alt: "A view down a steep San Francisco street between rows of houses",
    desktopSrc: "https://d3sh7ah1ts7yf7.cloudfront.net/blog/life_lately/3.jpeg",
    focus: "50% 62%",
  },
  {
    id: "trek",
    location: "Machu Picchu, Peru",
    coords: "13.1631°S 72.5450°W",
    alt: "Standing above the terraces at Machu Picchu as the mist clears",
    desktopSrc: "https://d3sh7ah1ts7yf7.cloudfront.net/blog/salkantay/166.jpeg",
    focus: "50% 43%",
  },
  {
    id: "valley",
    location: "Yosemite, California",
    coords: "37.7456°N 119.5936°W",
    alt: "Standing above Yosemite Valley with the granite cliffs behind me",
    desktopSrc: "https://d3sh7ah1ts7yf7.cloudfront.net/blog/yosemite/61.jpeg",
    focus: "50% 44%",
  },
];

// Birth date was a literal buried in components/About/rightRail.
export const BIRTH_DATE = "1994/07/14";

export const FIRST_IMAGE_PATH = "/static/assets/images/first_image.webp";

export const DESKTOP_IMAGE_PATH =
  "https://hurley-site-images.s3-eu-west-1.amazonaws.com/minified_new/desktop/";

export const MOBILE_IMAGE_PATH =
  "https://hurley-site-images.s3-eu-west-1.amazonaws.com/minified_new/mobile/";

export const NUMBER_OF_IMAGES = 6;

export const LEFT_KEY = "ArrowLeft";

export const RIGHT_KEY = "ArrowRight";

export const MAP_ZOOM = 13;

export const LOCATIONS = [
  {
    name: "galway" as const,
    lat: 53.27,
    lng: -9.057,
  },
  {
    name: "dublin" as const,
    lat: 53.35,
    lng: -6.26,
  },
  {
    name: "sf" as const,
    lat: 37.8,
    lng: -122.42,
  },
];

export const EMAIL = "jhurley070@gmail.com";

export const MAP_STYLES = [
  {
    featureType: "administrative",
    elementType: "labels.text.fill",
    stylers: [
      {
        color: "#444444",
      },
    ],
  },
  {
    featureType: "landscape",
    elementType: "all",
    stylers: [
      {
        color: "#f2f2f2",
      },
    ],
  },
  {
    featureType: "poi",
    elementType: "all",
    stylers: [
      {
        visibility: "off",
      },
    ],
  },
  {
    featureType: "road",
    elementType: "all",
    stylers: [
      {
        saturation: -100,
      },
      {
        lightness: 45,
      },
    ],
  },
  {
    featureType: "road.highway",
    elementType: "all",
    stylers: [
      {
        visibility: "simplified",
      },
    ],
  },
  {
    featureType: "road.arterial",
    elementType: "labels.icon",
    stylers: [
      {
        visibility: "off",
      },
    ],
  },
  {
    featureType: "transit",
    elementType: "all",
    stylers: [
      {
        visibility: "off",
      },
    ],
  },
  {
    featureType: "water",
    elementType: "all",
    stylers: [
      {
        color: "#46bcec",
      },
      {
        visibility: "on",
      },
    ],
  },
];

export const DARK_MAP_STYLES = [
  {
    elementType: "geometry",
    stylers: [{ color: "#172126" }],
  },
  {
    elementType: "labels.text.fill",
    stylers: [{ color: "#BFC8CA" }],
  },
  {
    elementType: "labels.text.stroke",
    stylers: [{ color: "#172126" }],
  },
  {
    featureType: "administrative",
    elementType: "geometry.stroke",
    stylers: [{ color: "#213035" }],
  },
  {
    featureType: "poi",
    elementType: "all",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#2B373B" }],
  },
  {
    featureType: "road",
    elementType: "labels.text.fill",
    stylers: [{ color: "#BFC8CA" }],
  },
  {
    featureType: "transit",
    elementType: "all",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#2F5D57" }],
  },
];

export const experience = [
  {
    color: "#ffe11b",
    type: "work",
    date: experienceStrings.surveymonkeyMLDate,
    title: experienceStrings.surveymonkeyMLTitle,
    location: experienceStrings.surveymonkeyMLLocation,
    tasks: experienceStrings.surveymonkeyMLTasks,
    skills: experienceStrings.surveymonkeyMLSkills,
  },
  {
    color: "#00BF6F",
    type: "work",
    date: experienceStrings.surveymonkeyGrowthDate,
    title: experienceStrings.surveymonkeyGrowthTitle,
    location: experienceStrings.surveymonkeyGrowthLocation,
    tasks: experienceStrings.surveymonkeyGrowthTasks,
    skills: experienceStrings.surveymonkeyGrowthSkills,
  },
  {
    color: "#daad58",
    type: "work",
    date: experienceStrings.exordoDate,
    title: experienceStrings.exordoTitle,
    location: experienceStrings.exordoLocation,
    tasks: experienceStrings.exordoTasks,
    skills: experienceStrings.exordoSkills,
  },
  {
    color: "#a34a88",
    type: "school",
    date: experienceStrings.nuigDate,
    title: experienceStrings.nuigTitle,
    location: experienceStrings.nuigLocation,
    tasks: experienceStrings.nuigTasks,
  },
];

export const fadeDuration = 300;

export const TRANSITION_DURATION = 300;

export const IMAGE_TRANSITION_DURATION = 0.65;

export const COLORS = {
  white: "#fff",
  black: "#000",
  blue: "#5674fe",
  purple: "#8d39ea",
  grey: "#f1f1f1",
  darkBlue: "#556cd6",
  darkGrey: "#888888",
  lightBlue: "#2194f3",
  mediumGrey: "#a5a5a5",
  red: "#d92e3c",
  orange: "#eb9a0e",
  green: "#29941f",
  polyline: "#ff2527",
};

export const POLYLINE_OPACITY = 0.75;

export const POLYLINE_WEIGHT = 2;

export const FORMSPREE_URL = "https://formspree.io";

export const SUMMARY_PIE_POSITION = 70;

export const SUMMARY_PIE_ANGLE = 18;

export const SUMMARY_PIE_LINE_WIDTH = 20;

export const SUMMARY_PIE_RADIUS = 30;
