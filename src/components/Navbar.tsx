"use client";

import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 px-margin-mobile md:px-margin-desktop py-4 border-b ${
          isMenuOpen
            ? "bg-primary/95 text-[#F5F0E8] border-white/5"
            : `bg-surface-container-lowest text-primary border-black/5 ${
                isScrolled ? "shadow-md py-3" : "shadow-sm"
              }`
        }`}
      >
        <div className="max-w-container-max mx-auto w-full flex items-center justify-between">
          
          {/* Desktop Left Side Navigation (2 Links) */}
          <div className="hidden md:flex items-center gap-8 w-1/3">
            <a
              className={`font-body-md text-[12px] tracking-[0.15em] hover:text-gold transition-colors ${
                isMenuOpen ? "text-[#F5F0E8]" : "text-primary"
              }`}
              href="#"
            >
              COLLECTIONS
            </a>
            <a
              className={`font-body-md text-[12px] tracking-[0.15em] hover:text-gold transition-colors ${
                isMenuOpen ? "text-[#F5F0E8]" : "text-primary"
              }`}
              href="/customize"
            >
              CUSTOMISE
            </a>
          </div>

          {/* Mobile Left Side (Hamburger Menu Button) */}
          <div className="flex md:hidden w-1/3 justify-start">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="material-symbols-outlined text-2xl focus:outline-none hover:text-gold transition-colors"
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? "close" : "menu"}
            </button>
          </div>

          {/* Logo in the Middle */}
          <div className="w-1/3 flex justify-center">
            <span
              style={{
                fontFamily: "var(--font-eb-garamond), serif",
                fontStyle: "italic",
                fontSize: "32px",
                color: isMenuOpen ? "#F5F0E8" : "var(--color-primary)",
                transition: "color 0.3s ease",
              }}
            >
              Roohini
            </span>
          </div>

          {/* Desktop Right Side Navigation (2 Links + Shopping Bag) */}
          <div className="hidden md:flex items-center justify-end gap-8 w-1/3">
            <a
              className={`font-body-md text-[12px] tracking-[0.15em] hover:text-gold transition-colors ${
                isMenuOpen ? "text-[#F5F0E8]" : "text-primary"
              }`}
              href="#"
            >
              ABOUT
            </a>
            <a
              className={`font-body-md text-[12px] tracking-[0.15em] hover:text-gold transition-colors ${
                isMenuOpen ? "text-[#F5F0E8]" : "text-primary"
              }`}
              href="#"
            >
              CONTACT
            </a>
            <button
              aria-label="Shopping Bag"
              className="material-symbols-outlined text-xl ml-4 hover:text-gold transition-colors"
            >
              shopping_bag
            </button>
          </div>

          {/* Mobile Right Side (Shopping Bag Button) */}
          <div className="flex md:hidden w-1/3 justify-end">
            <button
              aria-label="Shopping Bag"
              className="material-symbols-outlined text-xl hover:text-gold transition-colors"
            >
              shopping_bag
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu Overlay */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-primary/98 z-40 flex flex-col pt-32 px-margin-mobile transition-all duration-500 ease-in-out ${
          isMenuOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-full pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 linen-overlay opacity-[0.05] pointer-events-none" />

        <div className="flex flex-col gap-8 text-center mt-12 relative z-10">
          <a
            className="font-headline-lg italic text-[32px] text-[#F5F0E8] hover:text-gold transition-colors tracking-wide"
            href="#"
            onClick={() => setIsMenuOpen(false)}
          >
            COLLECTIONS
          </a>
          <a
            className="font-headline-lg italic text-[32px] text-[#F5F0E8] hover:text-gold transition-colors tracking-wide"
            href="/customize"
            onClick={() => setIsMenuOpen(false)}
          >
            CUSTOMISE
          </a>
          <a
            className="font-headline-lg italic text-[32px] text-[#F5F0E8] hover:text-gold transition-colors tracking-wide"
            href="#"
            onClick={() => setIsMenuOpen(false)}
          >
            ABOUT
          </a>
          <a
            className="font-headline-lg italic text-[32px] text-[#F5F0E8] hover:text-gold transition-colors tracking-wide"
            href="#"
            onClick={() => setIsMenuOpen(false)}
          >
            CONTACT
          </a>
        </div>

        <div className="mt-auto mb-16 text-center text-gold/60 font-label-caps text-[10px] tracking-[0.3em] relative z-10">
          ROOHINI ATELIER LAHORE
        </div>
      </div>
    </>
  );
}
