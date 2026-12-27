"use client";

import Home from "./Home";
import About from "./About";
import Experience from "./Experience";
import Contact from "./Contact";
import Navbar from "./Navbar";
import Footer from "./Footer";
import type { PageProps } from "../utils/types";

export default function Portfolio(props: PageProps) {
  return (
    <>
      <a href="#home" className="skip">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Home />
        <About />
        <Experience />
        <Contact {...props} />
      </main>
      <Footer />
    </>
  );
}
