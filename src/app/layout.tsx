"use client";
import { GlobalStyle } from "../styles/GlobalStyle";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <GlobalStyle />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
