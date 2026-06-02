import React from "react";
import TextureOverlay from "@/components/TextureOverlay";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Craft from "@/components/Craft";
import Collections from "@/components/Collections";
import CustomizerTeaser from "@/components/CustomizerTeaser";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Texture Overlay */}
      <TextureOverlay />

      {/* Navigation */}
      <Navbar />

      {/* Page Sections */}
      <main>
        {/* Section 1: Hero */}
        <Hero />

        {/* Section 2: Our Craft */}
        <Craft />

        {/* Section 3: Signature Collections */}
        <Collections />

        {/* Section 4: Customizer Teaser */}
        <CustomizerTeaser />

        {/* Section 5: Testimonials */}
        <Testimonials />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
