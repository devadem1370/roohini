import React from "react";

export default function Footer() {
  return (
    <footer className="bg-charcoal pt-32 pb-12 text-white/60">
      <div className="max-w-container-max mx-auto px-margin-desktop">
        <div className="flex flex-col items-center mb-24">
          <span
            style={{
              fontFamily: "var(--font-eb-garamond), serif",
              fontStyle: "italic",
              fontSize: "32px",
              color: "#F5F0E8",
              marginBottom: "8px",
            }}
          >
            Roohini
          </span>
          <p className="font-label-caps text-[10px] tracking-[0.4em] text-gold">
            ATELIER LAHORE
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-white/10 pt-20 mb-20">
          <div className="space-y-6">
            <h5 className="text-white font-label-caps text-[12px] tracking-widest">
              SHOP
            </h5>
            <ul className="space-y-4 text-[13px] font-body-md">
              <li>
                <a className="hover:text-gold transition-colors" href="#">
                  The Signature Series
                </a>
              </li>
              <li>
                <a className="hover:text-gold transition-colors" href="#">
                  Cotton Essentials
                </a>
              </li>
              <li>
                <a className="hover:text-gold transition-colors" href="#">
                  Ceremony Wear
                </a>
              </li>
              <li>
                <a className="hover:text-gold transition-colors" href="#">
                  Linen Collection
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h5 className="text-white font-label-caps text-[12px] tracking-widest">
              CUSTOMISE
            </h5>
            <ul className="space-y-4 text-[13px] font-body-md">
              <li>
                <a className="hover:text-gold transition-colors" href="#">
                  Design Your Suit
                </a>
              </li>
              <li>
                <a className="hover:text-gold transition-colors" href="#">
                  Measuring Guide
                </a>
              </li>
              <li>
                <a className="hover:text-gold transition-colors" href="#">
                  Fabric Gallery
                </a>
              </li>
              <li>
                <a className="hover:text-gold transition-colors" href="#">
                  Bespoke Inquiry
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h5 className="text-white font-label-caps text-[12px] tracking-widest">
              HELP
            </h5>
            <ul className="space-y-4 text-[13px] font-body-md">
              <li>
                <a className="hover:text-gold transition-colors" href="#">
                  Shipping &amp; Returns
                </a>
              </li>
              <li>
                <a className="hover:text-gold transition-colors" href="#">
                  Size Guide
                </a>
              </li>
              <li>
                <a className="hover:text-gold transition-colors" href="#">
                  Contact Us
                </a>
              </li>
              <li>
                <a className="hover:text-gold transition-colors" href="#">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h5 className="text-white font-label-caps text-[12px] tracking-widest">
              FOLLOW
            </h5>
            <ul className="space-y-4 text-[13px] font-body-md">
              <li>
                <a className="hover:text-gold transition-colors" href="#">
                  Instagram
                </a>
              </li>
              <li>
                <a className="hover:text-gold transition-colors" href="#">
                  WhatsApp
                </a>
              </li>
              <li>
                <a className="hover:text-gold transition-colors" href="#">
                  Journal
                </a>
              </li>
              <li>
                <a className="hover:text-gold transition-colors" href="#">
                  Stockists
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/10 pt-12 gap-8">
          <div className="flex items-center gap-4 text-[11px] font-label-caps tracking-widest">
            <span>LAHORE, PAKISTAN</span>
            <span className="w-1 h-1 bg-gold rounded-full" />
            <span>EST. 2024</span>
          </div>

          <div className="flex gap-8">
            <a className="text-xl hover:text-gold transition-colors" href="#" aria-label="WhatsApp Chat">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                chat
              </span>
            </a>
            <a className="text-xl hover:text-gold transition-colors" href="#" aria-label="Instagram Page">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                photo_camera
              </span>
            </a>
          </div>

          <div className="text-[11px] font-body-md opacity-50">
            &copy; 2024 Roohini Atelier. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
