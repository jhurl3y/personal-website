import { useState } from "react";
import { useColorScheme } from "@mui/material/styles";
import NorthEast from "@mui/icons-material/NorthEast";
import LocationOnOutlined from "@mui/icons-material/LocationOnOutlined";
import {
  DARK_MAP_STYLES,
  EMAIL,
  LOCATIONS,
  MAP_STYLES,
  MAP_ZOOM,
} from "../../utils/constants";
import type { PageProps } from "../../utils/types";
import { contactStrings } from "../../utils/strings";
import Map from "../Map";
import Form from "./form";
import styles from "./contact.module.css";

export default function Contact({ formspree, maps }: PageProps) {
  const [location, setLocation] = useState(LOCATIONS[2]);
  const { colorScheme } = useColorScheme();

  return (
    <section
      className="section tint"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className={`wrap ${styles.contact}`}>
        <div>
          <p className="kicker">Contact</p>
          <h2 id="contact-title">
            Get in touch<span>.</span>
          </h2>
          <p className={styles.intro}>{contactStrings.intro}</p>
          <a
            className={formspree ? "text-link" : "button"}
            href={`mailto:${EMAIL}`}
          >
            {EMAIL} <NorthEast />
          </a>
        </div>
        {formspree && <Form formspree={formspree} />}
        <div className={formspree || maps ? styles.route : styles.sketch}>
          {maps && (
            <div className={styles.cities}>
              <LocationOnOutlined />
              {LOCATIONS.map((city) => (
                <button
                  key={city.name}
                  aria-pressed={location === city}
                  onClick={() => setLocation(city)}
                >
                  {contactStrings[city.name]}
                </button>
              ))}
            </div>
          )}
          <Map
            location={location}
            zoom={MAP_ZOOM}
            mapStyles={colorScheme === "dark" ? DARK_MAP_STYLES : MAP_STYLES}
            title="contact-map"
            mapSx={{ height: maps ? 270 : "auto" }}
            apiKey={maps}
          />
        </div>
      </div>
    </section>
  );
}
