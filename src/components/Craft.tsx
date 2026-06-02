"use client";

import React, { useEffect, useRef, useState } from "react";

export default function Craft() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState([false, false, false]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Stagger reveal of the columns
            setTimeout(() => setRevealed((prev) => [true, prev[1], prev[2]]), 0);
            setTimeout(() => setRevealed((prev) => [prev[0], true, prev[2]]), 130);
            setTimeout(() => setRevealed((prev) => [prev[0], prev[1], true]), 260);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-background overflow-hidden py-[100px]" ref={containerRef}>
      <div className="max-w-container-max mx-auto px-margin-desktop">
        <div className="flex flex-col items-center text-center">
          <span className="font-cormorant-sc text-[12px] text-gold tracking-[0.22em] block mb-[16px]">
            OUR CRAFT
          </span>
          <div className="w-[30px] h-[1px] bg-gold mb-[52px]" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {/* Col 1 */}
          <div
            className={`craft-col py-12 md:px-8 border-b md:border-b-0 md:border-r border-gold/40 flex flex-col items-center text-center transition-all duration-700 ${
              revealed[0] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[18px]"
            }`}
          >
            <span className="material-symbols-outlined text-[30px] text-gold mb-[20px]">
              hand_gesture
            </span>
            <h3 className="font-cormorant-garamond text-[22px] font-[500] text-charcoal mb-[12px]">
              Handcut & Stitched
            </h3>
            <p className="font-body-md text-[14px] leading-[1.85] text-charcoal/65 max-w-[200px]">
              Each garment is individually drafted and hand-finished by master artisans in our Lahore atelier.
            </p>
          </div>
          {/* Col 2 */}
          <div
            className={`craft-col py-12 md:px-8 border-b md:border-b-0 md:border-r border-gold/40 flex flex-col items-center text-center transition-all duration-700 ${
              revealed[1] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[18px]"
            }`}
          >
            <span className="material-symbols-outlined text-[30px] text-gold mb-[20px]">
              straighten
            </span>
            <h3 className="font-cormorant-garamond text-[22px] font-[500] text-charcoal mb-[12px]">
              Made to Measure
            </h3>
            <p className="font-body-md text-[14px] leading-[1.85] text-charcoal/65 max-w-[200px]">
              Our proprietary algorithm converts your simple body measurements into a perfect-fit pattern.
            </p>
          </div>
          {/* Col 3 */}
          <div
            className={`craft-col py-12 md:px-8 flex flex-col items-center text-center transition-all duration-700 ${
              revealed[2] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[18px]"
            }`}
          >
            <span className="material-symbols-outlined text-[30px] text-gold mb-[20px]">
              texture
            </span>
            <h3 className="font-cormorant-garamond text-[22px] font-[500] text-charcoal mb-[12px]">
              Premium Fabrics
            </h3>
            <p className="font-body-md text-[14px] leading-[1.85] text-charcoal/65 max-w-[200px]">
              Ethically sourced Egyptian cotton, fine Irish linen, and Grade-A mulberry silks from heritage mills.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
