// src/app/page.tsx
import Hero from "../components/Hero";
import SobreMi from "../components/SobreMi";
import Servicios from "../components/Servicios";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SobreMi />
      <Servicios />
    </>
  );
}
