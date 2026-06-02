"use client";

import React, { useState, useEffect, useRef } from "react";

const collars = [
  { id: "mandarin", name: "Mandarin Collar", type: "band" },
  { id: "classic", name: "Classic Spread", type: "classic" },
  { id: "sherwani", name: "Royal Sherwani", type: "sherwani" },
];

const fabrics = [
  { id: "sand", name: "Egyptian Sand Linen", color: "#E5DACE" },
  { id: "green", name: "Emerald Forest Silk", color: "#1C2C26" },
  { id: "walnut", name: "Rich Walnut Cotton", color: "#3B2C21" },
  { id: "white", name: "Crisp Imperial Cotton", color: "#E8E8E8" },
];

export default function CustomizerTeaser() {
  const [selectedCollar, setSelectedCollar] = useState("classic");
  const [selectedFabric, setSelectedFabric] = useState("sand");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    if (containerRef.current) {
      const animatedElements = containerRef.current.querySelectorAll(".fade-up");
      animatedElements.forEach((el) => observer.observe(el));
    }

    return () => observer.disconnect();
  }, []);

  const activeFabricColor = fabrics.find((f) => f.id === selectedFabric)?.color || "#E5DACE";
  const activeCollarName = collars.find((c) => c.id === selectedCollar)?.name || "Classic Spread";
  const activeFabricName = fabrics.find((f) => f.id === selectedFabric)?.name || "Egyptian Sand Linen";

  return (
    <section className="bg-primary py-32 relative overflow-hidden" id="customizer" ref={containerRef}>
      {/* Texture Overlay */}
      <div className="absolute inset-0 linen-overlay opacity-[0.06] pointer-events-none" />

      <div className="max-w-container-max mx-auto px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Left Side Info */}
        <div className="fade-up">
          <h2 className="text-white font-headline-lg italic text-[52px] leading-tight mb-8">
            Every stitch,
            <br />
            your choice.
          </h2>
          <p className="text-on-primary-container font-body-md text-lg max-w-md mb-12">
            Select from over 40 collar styles, 100+ premium fabrics, and personalized embroidery options. Your vision, brought to life by our master tailors.
          </p>
          <a
            className="inline-flex items-center gap-4 px-12 py-5 bg-background text-primary font-label-caps text-[13px] tracking-widest hover:bg-gold hover:text-white transition-all duration-500"
            href="/customize"
          >
            START CUSTOMISING
            <span className="material-symbols-outlined text-sm">edit_note</span>
          </a>
        </div>

        {/* Right Side Teaser Block (Interactive) */}
        <div className="relative fade-up" style={{ transitionDelay: "300ms" }}>
          <div className="bg-primary-container/30 backdrop-blur-sm border border-white/10 p-8 md:p-12 relative z-10">
            {/* Live Preview Display */}
            <div className="flex flex-col items-center justify-center mb-8 border-b border-white/10 pb-6">
              <div className="w-full flex items-center justify-between mb-4">
                <span className="font-label-caps text-white text-[11px] tracking-[0.2em]">
                  LIVE SPECIFICATION
                </span>
                <div className="text-right">
                  <span className="text-[10px] font-label-caps text-gold block">
                    {activeCollarName.toUpperCase()}
                  </span>
                  <span className="text-[10px] text-white/50 block font-body-md mt-0.5">
                    {activeFabricName}
                  </span>
                </div>
              </div>

              {/* Minimal SVG Silhouette Customiser Mock */}
              <div className="w-[180px] h-[180px] relative flex items-center justify-center bg-black/10 border border-white/5 rounded-full p-4 transition-all duration-500">
                <svg
                  viewBox="0 0 100 100"
                  className="w-full h-full drop-shadow-[0_4px_12px_rgba(0,0,0,0.3)] transition-all duration-500"
                >
                  {/* Suit chest silhouette */}
                  <path
                    d="M20 90 L80 90 L75 35 L50 48 L25 35 Z"
                    fill={activeFabricColor}
                    stroke="rgba(255,255,255,0.15)"
                    strokeWidth="1.5"
                    className="transition-all duration-500"
                  />

                  {/* Inner lining / shirt */}
                  <path
                    d="M42 44 L58 44 L50 56 Z"
                    fill="#F5F0E8"
                    opacity="0.8"
                    className="transition-all"
                  />

                  {/* Dynamic Collar Path Rendering */}
                  {selectedCollar === "mandarin" && (
                    <path
                      d="M33 34 C40 37, 60 37, 67 34 L69 31 C60 34, 40 34, 31 31 Z"
                      fill={activeFabricColor}
                      stroke="#B8943F"
                      strokeWidth="1"
                      className="transition-all duration-500"
                    />
                  )}

                  {selectedCollar === "classic" && (
                    <>
                      {/* Left lapel flap */}
                      <path
                        d="M31 31 L50 48 L42 32 Z"
                        fill={activeFabricColor}
                        stroke="rgba(255,255,255,0.3)"
                        strokeWidth="1"
                        className="transition-all duration-500"
                      />
                      {/* Right lapel flap */}
                      <path
                        d="M69 31 L50 48 L58 32 Z"
                        fill={activeFabricColor}
                        stroke="rgba(255,255,255,0.3)"
                        strokeWidth="1"
                        className="transition-all duration-500"
                      />
                    </>
                  )}

                  {selectedCollar === "sherwani" && (
                    <path
                      d="M32 33 C38 31, 62 31, 68 33 L67 22 C60 20, 40 20, 33 22 Z"
                      fill={activeFabricColor}
                      stroke="#B8943F"
                      strokeWidth="1"
                      className="transition-all duration-500"
                    />
                  )}

                  {/* Buttons line */}
                  <line
                    x1="50"
                    y1="56"
                    x2="50"
                    y2="85"
                    stroke="#B8943F"
                    strokeWidth="1"
                    strokeDasharray="1 6"
                  />
                </svg>
              </div>
            </div>

            {/* Collar Selector Interface */}
            <div className="mb-8">
              <span className="font-label-caps text-white text-[11px] tracking-[0.2em] block mb-4">
                COLLAR SELECTOR
              </span>
              <div className="grid grid-cols-3 gap-6">
                {/* Collar 1 */}
                <button
                  onClick={() => setSelectedCollar("mandarin")}
                  className={`aspect-square flex flex-col items-center justify-center p-4 cursor-pointer transition-all border ${
                    selectedCollar === "mandarin"
                      ? "border-gold bg-white/5"
                      : "border-white/20 hover:border-white/50"
                  }`}
                  aria-label="Select Mandarin Collar"
                >
                  <div className="w-full h-1 bg-white" />
                  <span className="text-[9px] font-label-caps text-white/60 tracking-wider mt-4">
                    MANDARIN
                  </span>
                </button>

                {/* Collar 2 */}
                <button
                  onClick={() => setSelectedCollar("classic")}
                  className={`aspect-square flex flex-col items-center justify-center p-4 cursor-pointer transition-all border relative overflow-hidden ${
                    selectedCollar === "classic"
                      ? "border-gold bg-white/5"
                      : "border-white/20 hover:border-white/50"
                  }`}
                  aria-label="Select Classic Collar"
                >
                  <div className="w-full h-2 bg-gold absolute top-1/2 -translate-y-1/2" />
                  <span className="text-[9px] font-label-caps text-white/60 tracking-wider mt-12 relative z-10">
                    CLASSIC
                  </span>
                </button>

                {/* Collar 3 */}
                <button
                  onClick={() => setSelectedCollar("sherwani")}
                  className={`aspect-square flex flex-col items-center justify-center p-4 cursor-pointer transition-all border ${
                    selectedCollar === "sherwani"
                      ? "border-gold bg-white/5"
                      : "border-white/20 hover:border-white/50"
                  }`}
                  aria-label="Select Sherwani Collar"
                >
                  <div className="w-1/2 h-4 border-2 border-white" />
                  <span className="text-[9px] font-label-caps text-white/60 tracking-wider mt-4">
                    SHERWANI
                  </span>
                </button>
              </div>
            </div>

            {/* Fabric Selector Interface */}
            <div>
              <span className="font-label-caps text-white text-[11px] tracking-[0.2em] block mb-4">
                FABRIC SELECTION
              </span>
              <div className="flex gap-4">
                {fabrics.map((fabric) => (
                  <button
                    key={fabric.id}
                    onClick={() => setSelectedFabric(fabric.id)}
                    className={`w-10 h-10 rounded-full transition-all duration-300 ${
                      selectedFabric === fabric.id
                        ? "border-2 border-white ring-2 ring-gold"
                        : "hover:scale-105"
                    }`}
                    style={{ backgroundColor: fabric.color }}
                    title={fabric.name}
                    aria-label={`Select fabric: ${fabric.name}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Decorative Framing */}
          <div className="absolute -top-12 -right-12 w-24 h-24 border-t border-r border-gold/40 pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-24 h-24 border-b border-l border-gold/40 pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
