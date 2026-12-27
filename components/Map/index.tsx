import React, { useMemo } from "react";
import Box from "@mui/material/Box";
import { contactStrings } from "../../utils/strings";
import { GoogleMap, Polyline, useJsApiLoader } from "@react-google-maps/api";
import { LOCATIONS } from "../../utils/constants";
import type { SxProps, Theme } from "@mui/material/styles";
import type { MapsKey } from "../../utils/types";

type LatLng = { lat: number; lng: number };
type MapOptions = google.maps.MapOptions;

type MapComponentProps = {
  center: LatLng;
  zoom: number;
  options: MapOptions;
  showPolyline: boolean;
  polylineData: LatLng[];
  polylineOptions: google.maps.PolylineOptions;
};

type LoadedMapProps = MapComponentProps & { apiKey: string };

type MapContainerProps = {
  location: LatLng;
  zoom: number;
  mapStyles?: google.maps.MapTypeStyle[];
  title: string;
  showPolyline?: boolean;
  polylineData?: LatLng[];
  polylineOptions?: google.maps.PolylineOptions;
  mapSx?: SxProps<Theme>;
  apiKey: MapsKey;
};

const MapComponent = ({
  center,
  zoom,
  options,
  showPolyline,
  polylineData,
  polylineOptions,
}: MapComponentProps) => (
  <GoogleMap
    center={center}
    zoom={zoom}
    options={options}
    mapContainerStyle={{ height: "100%", width: "100%" }}
  >
    {showPolyline && <Polyline path={polylineData} options={polylineOptions} />}
  </GoogleMap>
);

// Bug 7.10: the Google loader lives in its own component so it is only mounted
// when an API key exists. `useJsApiLoader` is a hook and cannot be called
// conditionally, so guarding inside MapContainer would still have fired the
// request with an undefined key.
const LoadedMap = ({
  apiKey,
  center,
  zoom,
  options,
  showPolyline,
  polylineData,
  polylineOptions,
}: LoadedMapProps) => {
  const { isLoaded, loadError } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: apiKey,
  });

  if (loadError) return <MapFallback />;
  if (!isLoaded) return null;

  return (
    <MapComponent
      center={center}
      zoom={zoom}
      options={options}
      showPolyline={showPolyline}
      polylineData={polylineData}
      polylineOptions={polylineOptions}
    />
  );
};

// A simple route drawing also works offline or without a Maps key.
const MapFallback = () => (
  <svg
    viewBox="0 0 540 170"
    width="100%"
    height="100%"
    role="img"
    aria-label="From Galway to Dublin to San Francisco"
    style={{ display: "block", maxWidth: 620, margin: "auto" }}
  >
    <path
      d="M66 92 Q148 16 222 92 T444 92"
      fill="none"
      stroke="currentColor"
      strokeDasharray="6 6"
      strokeWidth="2"
    />
    {LOCATIONS.map(({ name }, i) => (
      <g key={name} transform={`translate(${[66, 222, 444][i]} 92)`}>
        <circle r="8" fill="var(--orange)" />
        <text
          y={i === 0 ? 40 : -28}
          textAnchor="middle"
          fill="currentColor"
          fontFamily="var(--script)"
          fontSize="30"
        >
          {contactStrings[name]}
        </text>
      </g>
    ))}
    <path
      d="M147 52l-26-14 7-2 33 12 23-5q14 0 3 7l-25 5-23 23-7 1 14-21-19 3-10-8 4-1 8 3z"
      fill="var(--orange)"
    />
  </svg>
);

const MapContainer = ({
  location: { lng, lat },
  zoom,
  mapStyles = [],
  title,
  showPolyline = false,
  polylineData = [],
  polylineOptions = {},
  mapSx,
  apiKey,
}: MapContainerProps) => {
  const center = useMemo(() => ({ lng, lat }), [lng, lat]);
  const options = useMemo(
    () => ({
      disableDefaultUI: true,
      disableDoubleClickZoom: true,
      scrollwheel: false,
      styles: mapStyles,
    }),
    [mapStyles]
  );

  return (
    <Box id={title} sx={mapSx}>
      {apiKey ? (
        <LoadedMap
          apiKey={apiKey}
          center={center}
          zoom={zoom}
          options={options}
          showPolyline={showPolyline}
          polylineData={polylineData}
          polylineOptions={polylineOptions}
        />
      ) : (
        <MapFallback />
      )}
    </Box>
  );
};

export default MapContainer;
