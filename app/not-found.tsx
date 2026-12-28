import Link from "next/link";
import { Flight } from "../components/Home/Artwork";
import styles from "./missing.module.css";
export default function NotFound() {
  return (
    <main className={"wrap " + styles.missing}>
      <Link className="monogram" href="/" aria-label="James Hurley, home">
        JH<span>.</span>
      </Link>
      <div className={styles.sketch}>
        <Flight />
      </div>
      <p className="kicker">404 · Page not found</p>
      <h1>
        Off course<span>.</span>
      </h1>
      <Link href="/" className="button">
        Back home →
      </Link>
      <Link href="/travel" className="text-link">
        Explore the globe
      </Link>
    </main>
  );
}
