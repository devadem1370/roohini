"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fabrics = [
  { id: "navy", name: "Steel Blue Khaddar", material: "Steel Blue Blend", color: "#50667a" },
  { id: "white", name: "White Khaddar", material: "100% Cotton", color: "#ffffff" },
  { id: "grey", name: "Grey Linen", material: "Linen Blend", color: "#d1d1d1" },
  { id: "beige", name: "Beige Cotton", material: "Premium Giza", color: "#e6dbcc" },
  { id: "navy-dobby", name: "Navy Dobby", material: "Textured Dobby", color: "#1a2a3a" },
];

const collars = [
  { id: "band", name: "Band", icon: "stylus" },
  { id: "mandarin", name: "Mandarin", icon: "apparel" },
  { id: "classic", name: "Classic Straight", icon: "check_indeterminate_small" },
];

const cuffs = [
  { id: "single", name: "Single Button" },
  { id: "double", name: "Double Button" },
  { id: "french", name: "French Cuff" },
  { id: "embroidered", name: "Embroidered" },
];

const plackets = [
  { id: "open", name: "Open" },
  { id: "button-through", name: "Button-through" },
  { id: "concealed", name: "Concealed" },
];

const hems = [
  { id: "straight", name: "Straight" },
  { id: "curved", name: "Curved" },
  { id: "asymmetric", name: "Asymmetric" },
];

export default function CustomizePage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedFabric, setSelectedFabric] = useState(fabrics[0]);
  const [selectedCollar, setSelectedCollar] = useState("band");
  const [selectedCuff, setSelectedCuff] = useState("single");
  const [chestPocket, setChestPocket] = useState(false);
  const [sidePockets, setSidePockets] = useState(true);
  const [placketStyle, setPlacketStyle] = useState("open");
  const [kameezLength, setKameezLength] = useState(2); // 1: Knee, 2: Mid-calf, 3: Ankle
  const [hemStyle, setHemStyle] = useState("straight");
  
  // Measurements
  const [chest, setChest] = useState("");
  const [shoulders, setShoulders] = useState("");
  const [sleeves, setSleeves] = useState("");
  const [kameezLenInput, setKameezLenInput] = useState("");
  const [trouserLenInput, setTrouserLenInput] = useState("");
  const [waist, setWaist] = useState("");

  const [isPreviewFade, setIsPreviewFade] = useState(false);

  // Trigger preview image crossfade animation on updates
  useEffect(() => {
    setIsPreviewFade(true);
    const timer = setTimeout(() => setIsPreviewFade(false), 200);
    return () => clearTimeout(timer);
  }, [selectedFabric, selectedCollar, selectedCuff, chestPocket, sidePockets, placketStyle, kameezLength, hemStyle]);

  const lengthLabels = ["Knee", "Mid-calf", "Ankle"];

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <Navbar />

      <main className="pt-[76px] min-h-screen flex flex-col md:flex-row">
        {/* Left Panel: Preview (Sticky) */}
        <aside className="w-full md:w-[45%] md:h-[calc(100vh-76px)] md:sticky md:top-[76px] bg-surface-container-low border-r-[0.5px] border-outline/10 p-8 flex flex-col justify-between">
          <div className="flex-1 flex items-center justify-center relative overflow-hidden min-h-[300px] md:min-h-0">
            {/* Fabric Texture Pattern Overlay */}
            <div className="absolute inset-0 fabric-texture pointer-events-none z-10" />

            {/* Suit Image Base */}
            <img
              alt="Shalwar Kameez Preview"
              className={`max-h-[320px] md:max-h-[420px] object-contain drop-shadow-2xl transition-all duration-300 ${
                isPreviewFade ? "opacity-60 scale-95" : "opacity-100 scale-100"
              }`}
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0oa9R_r_CfWogkRbALFrueypq-6ZY4LqxocvzqgnmFh69Qf9GHKzZCFzZ1J7hiPvM0hLtRLZm3jZvNp-BMdnfCD7_952A2rEQ4vGHsP45csgLXxZZR5tqlR2eDNcF5XQ-PnCI03xMeR53UTv9OADDTASlQLIZ4UqcA5Jjdirxy9jtiS8uhQi6eU0w9vpaPSUdy19AeXW6Dd1tnXqGUT2LnZUP4xtDlrNy6P6so3HKmnwHyGZ197_3ShIIF0UfsnD_eHQmB9j9CB8"
            />

            {/* Color Blend Tint Overlay matching selected fabric swatch */}
            <div
              className="absolute inset-0 pointer-events-none mix-blend-color transition-all duration-500"
              style={{
                backgroundColor: selectedFabric.color,
                opacity: selectedFabric.color === "#ffffff" ? 0.05 : 0.45,
              }}
            />
          </div>

          {/* Swatch & Spec Summary */}
          <div className="mt-8 space-y-6">
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 rounded-full border border-outline/20 shadow-inner relative overflow-hidden transition-all duration-500"
                style={{ backgroundColor: selectedFabric.color }}
              >
                <div className="absolute inset-0 fabric-texture" />
              </div>
              <div>
                <span className="block font-label-caps text-label-caps text-on-surface-variant mb-1 uppercase tracking-[0.1em] text-[10px]">
                  Selected Fabric
                </span>
                <p className="font-headline-md text-xl font-medium text-primary">
                  {selectedFabric.name}
                </p>
              </div>
            </div>

            <div className="pt-6 border-t-[0.5px] border-outline/20">
              <div className="flex justify-between items-end mb-6">
                <div>
                  <span className="block font-label-caps text-label-caps text-on-surface-variant mb-1 uppercase tracking-[0.1em] text-[10px]">
                    Estimated Cost
                  </span>
                  <p className="font-body-lg text-lg font-semibold text-primary">
                    PKR 4,200
                  </p>
                </div>
                <span className="font-body-md text-[13px] text-on-surface-variant italic">
                  Lead time: 12-14 days
                </span>
              </div>
              
              <button className="w-full bg-primary-container text-white font-label-caps text-[13px] tracking-[0.2em] py-5 transition-all hover:bg-primary active:scale-[0.98]">
                ADD TO ORDER
              </button>
            </div>
          </div>
        </aside>

        {/* Right Panel: Customizer Options */}
        <section className="w-full md:w-[55%] p-margin-mobile md:p-margin-desktop overflow-x-hidden flex flex-col justify-between">
          <div className="flex-1">
            {/* Step Progress Dots */}
            <div className="flex items-center gap-3 mb-12">
              {[0, 1, 2, 3, 4, 5].map((idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentStep(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    currentStep === idx ? "step-active scale-125" : "bg-outline-variant hover:bg-outline"
                  }`}
                  aria-label={`Go to step ${idx + 1}`}
                />
              ))}
            </div>

            {/* Steps Container */}
            <div className="relative min-h-[400px]">
              
              {/* Step 1: Fabric Selection */}
              {currentStep === 0 && (
                <section className="space-y-8 animate-fadeIn">
                  <header>
                    <span className="block font-label-caps text-label-caps text-gold mb-2 text-[11px] tracking-widest">
                      01 — FABRIC
                    </span>
                    <h2 className="font-headline-lg text-[28px] font-medium text-primary">
                      Choose your fabric
                    </h2>
                  </header>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {fabrics.map((fabric) => (
                      <button
                        key={fabric.id}
                        onClick={() => setSelectedFabric(fabric)}
                        className="group flex flex-col items-center gap-4 text-center focus:outline-none"
                      >
                        <div
                          className={`w-20 h-20 rounded-full border border-outline/20 group-hover:scale-105 transition-all duration-300 shadow-sm relative overflow-hidden ring-offset-4 ${
                            selectedFabric.id === fabric.id ? "ring-2 ring-gold scale-105" : ""
                          }`}
                          style={{ backgroundColor: fabric.color }}
                        >
                          <div className="absolute inset-0 fabric-texture" />
                        </div>
                        <div>
                          <p className="font-label-caps text-[12px] font-medium text-primary">
                            {fabric.name}
                          </p>
                          <p className="text-[9px] text-on-surface-variant tracking-wider uppercase mt-1">
                            {fabric.material}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="pt-12">
                    <button
                      onClick={handleNext}
                      className="flex items-center gap-3 font-label-caps text-[12px] text-primary font-semibold group hover:text-gold transition-all"
                    >
                      CONTINUE TO COLLAR{" "}
                      <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </section>
              )}

              {/* Step 2: Collar Design */}
              {currentStep === 1 && (
                <section className="space-y-8 animate-fadeIn">
                  <header>
                    <span className="block font-label-caps text-label-caps text-gold mb-2 text-[11px] tracking-widest">
                      02 — COLLAR DESIGN
                    </span>
                    <h2 className="font-headline-lg text-[28px] font-medium text-primary">
                      Signature necklines
                    </h2>
                  </header>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {collars.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => setSelectedCollar(c.id)}
                        className={`border p-6 flex flex-col items-center justify-center transition-all duration-300 gap-4 group ${
                          selectedCollar === c.id
                            ? "border-gold bg-[#f2ede5] shadow-inner scale-102"
                            : "border-outline/20 hover:border-gold/50"
                        }`}
                      >
                        <span className="material-symbols-outlined text-[48px] text-primary transition-transform group-hover:scale-105">
                          {c.icon}
                        </span>
                        <span className="font-label-caps text-[12px] font-semibold text-primary uppercase">
                          {c.name}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="pt-12 flex justify-between">
                    <button
                      onClick={handleBack}
                      className="flex items-center gap-3 font-label-caps text-[12px] text-on-surface-variant font-semibold group hover:text-primary transition-all"
                    >
                      <span className="material-symbols-outlined text-[18px] group-hover:-translate-x-1 transition-transform">
                        arrow_back
                      </span>
                      BACK
                    </button>
                    <button
                      onClick={handleNext}
                      className="flex items-center gap-3 font-label-caps text-[12px] text-primary font-semibold group hover:text-gold transition-all"
                    >
                      CONTINUE TO CUFFS{" "}
                      <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </section>
              )}

              {/* Step 3: Cuff Design */}
              {currentStep === 2 && (
                <section className="space-y-8 animate-fadeIn">
                  <header>
                    <span className="block font-label-caps text-label-caps text-gold mb-2 text-[11px] tracking-widest">
                      03 — CUFF DESIGN
                    </span>
                    <h2 className="font-headline-lg text-[28px] font-medium text-primary">
                      The finish at the wrist
                    </h2>
                  </header>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {cuffs.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => setSelectedCuff(c.id)}
                        className={`border p-4 text-center transition-all duration-300 hover:scale-102 ${
                          selectedCuff === c.id
                            ? "bg-primary text-white border-primary shadow-md"
                            : "border-outline/20 hover:border-gold"
                        }`}
                      >
                        <span className="block font-label-caps text-[10px] tracking-wider uppercase font-semibold">
                          {c.name}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="pt-12 flex justify-between">
                    <button
                      onClick={handleBack}
                      className="flex items-center gap-3 font-label-caps text-[12px] text-on-surface-variant font-semibold group hover:text-primary transition-all"
                    >
                      <span className="material-symbols-outlined text-[18px] group-hover:-translate-x-1 transition-transform">
                        arrow_back
                      </span>
                      BACK
                    </button>
                    <button
                      onClick={handleNext}
                      className="flex items-center gap-3 font-label-caps text-[12px] text-primary font-semibold group hover:text-gold transition-all"
                    >
                      CONTINUE TO DETAILS{" "}
                      <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </section>
              )}

              {/* Step 4: Pocket & Placket */}
              {currentStep === 3 && (
                <section className="space-y-12 animate-fadeIn">
                  <header>
                    <span className="block font-label-caps text-label-caps text-gold mb-2 text-[11px] tracking-widest">
                      04 — POCKET & PLACKET
                    </span>
                    <h2 className="font-headline-lg text-[28px] font-medium text-primary">
                      Functional details
                    </h2>
                  </header>

                  <div className="space-y-10">
                    <div className="flex flex-col sm:flex-row gap-12">
                      <div className="flex items-center gap-4">
                        <span className="font-body-md text-[15px] font-medium text-on-surface">
                          Chest Pocket
                        </span>
                        <button
                          onClick={() => setChestPocket(!chestPocket)}
                          className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${
                            chestPocket ? "bg-gold" : "bg-outline-variant"
                          }`}
                        >
                          <div
                            className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow-md transform transition-transform duration-300 ${
                              chestPocket ? "translate-x-6" : "translate-x-0"
                            }`}
                          />
                        </button>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="font-body-md text-[15px] font-medium text-on-surface">
                          Side Pockets
                        </span>
                        <button
                          onClick={() => setSidePockets(!sidePockets)}
                          className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${
                            sidePockets ? "bg-gold" : "bg-outline-variant"
                          }`}
                        >
                          <div
                            className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow-md transform transition-transform duration-300 ${
                              sidePockets ? "translate-x-6" : "translate-x-0"
                            }`}
                          />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="font-label-caps text-label-caps text-on-surface-variant uppercase text-[11px] tracking-wider block font-semibold">
                        Placket Style
                      </label>
                      <div className="flex flex-wrap gap-4">
                        {plackets.map((p) => (
                          <button
                            key={p.id}
                            onClick={() => setPlacketStyle(p.id)}
                            className={`px-6 py-3 border text-label-caps font-label-caps transition-all ${
                              placketStyle === p.id
                                ? "bg-primary text-white border-primary shadow-sm"
                                : "border-outline/20 hover:border-primary text-primary"
                            }`}
                          >
                            {p.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-12 flex justify-between">
                    <button
                      onClick={handleBack}
                      className="flex items-center gap-3 font-label-caps text-[12px] text-on-surface-variant font-semibold group hover:text-primary transition-all"
                    >
                      <span className="material-symbols-outlined text-[18px] group-hover:-translate-x-1 transition-transform">
                        arrow_back
                      </span>
                      BACK
                    </button>
                    <button
                      onClick={handleNext}
                      className="flex items-center gap-3 font-label-caps text-[12px] text-primary font-semibold group hover:text-gold transition-all"
                    >
                      CONTINUE TO SILHOUETTE{" "}
                      <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </section>
              )}

              {/* Step 5: Hem & Length */}
              {currentStep === 4 && (
                <section className="space-y-12 animate-fadeIn">
                  <header>
                    <span className="block font-label-caps text-label-caps text-gold mb-2 text-[11px] tracking-widest">
                      05 — HEM & LENGTH
                    </span>
                    <h2 className="font-headline-lg text-[28px] font-medium text-primary">
                      The silhouette
                    </h2>
                  </header>

                  <div className="space-y-12">
                    <div className="space-y-4">
                      <div className="flex justify-between font-label-caps text-label-caps text-on-surface-variant uppercase text-[11px] tracking-wider font-semibold">
                        <span>Kameez Length</span>
                        <span className="text-gold">{lengthLabels[kameezLength - 1]}</span>
                      </div>
                      <input
                        className="w-full h-px bg-outline-variant appearance-none accent-gold cursor-pointer"
                        max="3"
                        min="1"
                        onChange={(e) => setKameezLength(Number(e.target.value))}
                        type="range"
                        value={kameezLength}
                      />
                      <div className="flex justify-between text-[9px] text-on-surface-variant uppercase tracking-widest font-semibold">
                        <span>Knee</span>
                        <span>Mid-calf</span>
                        <span>Ankle</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="font-label-caps text-label-caps text-on-surface-variant uppercase text-[11px] tracking-wider block font-semibold">
                        Hem Style
                      </label>
                      <div className="grid grid-cols-3 gap-4">
                        {hems.map((h) => (
                          <button
                            key={h.id}
                            onClick={() => setHemStyle(h.id)}
                            className={`border p-6 text-center transition-all duration-300 ${
                              hemStyle === h.id
                                ? "bg-surface-container border-gold ring-1 ring-gold shadow-inner"
                                : "border-outline/20 hover:border-gold"
                            }`}
                          >
                            <span className="font-label-caps text-[11px] font-semibold text-primary uppercase">
                              {h.name}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-12 flex justify-between">
                    <button
                      onClick={handleBack}
                      className="flex items-center gap-3 font-label-caps text-[12px] text-on-surface-variant font-semibold group hover:text-primary transition-all"
                    >
                      <span className="material-symbols-outlined text-[18px] group-hover:-translate-x-1 transition-transform">
                        arrow_back
                      </span>
                      BACK
                    </button>
                    <button
                      onClick={handleNext}
                      className="flex items-center gap-3 font-label-caps text-[12px] text-primary font-semibold group hover:text-gold transition-all"
                    >
                      CONTINUE TO MEASUREMENTS{" "}
                      <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </section>
              )}

              {/* Step 6: Measurements */}
              {currentStep === 5 && (
                <section className="space-y-8 animate-fadeIn">
                  <header>
                    <span className="block font-label-caps text-label-caps text-gold mb-2 text-[11px] tracking-widest">
                      06 — MEASUREMENTS
                    </span>
                    <h2 className="font-headline-lg text-[28px] font-medium text-primary">
                      Final proportions
                    </h2>
                  </header>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
                    <div className="space-y-2 group">
                      <label className="font-label-caps text-label-caps text-on-surface-variant uppercase text-[11px] tracking-wider font-semibold block transition-colors group-focus-within:text-gold">
                        Chest (Inches)
                      </label>
                      <input
                        value={chest}
                        onChange={(e) => setChest(e.target.value)}
                        className="w-full border-0 border-b-[0.5px] border-outline/30 bg-transparent px-0 py-2 focus:ring-0 focus:border-gold transition-all font-body-md text-primary"
                        placeholder="e.g. 40"
                        type="text"
                      />
                    </div>

                    <div className="space-y-2 group">
                      <label className="font-label-caps text-label-caps text-on-surface-variant uppercase text-[11px] tracking-wider font-semibold block transition-colors group-focus-within:text-gold">
                        Shoulders (Inches)
                      </label>
                      <input
                        value={shoulders}
                        onChange={(e) => setShoulders(e.target.value)}
                        className="w-full border-0 border-b-[0.5px] border-outline/30 bg-transparent px-0 py-2 focus:ring-0 focus:border-gold transition-all font-body-md text-primary"
                        placeholder="e.g. 18"
                        type="text"
                      />
                    </div>

                    <div className="space-y-2 group">
                      <label className="font-label-caps text-label-caps text-on-surface-variant uppercase text-[11px] tracking-wider font-semibold block transition-colors group-focus-within:text-gold">
                        Sleeve (Inches)
                      </label>
                      <input
                        value={sleeves}
                        onChange={(e) => setSleeves(e.target.value)}
                        className="w-full border-0 border-b-[0.5px] border-outline/30 bg-transparent px-0 py-2 focus:ring-0 focus:border-gold transition-all font-body-md text-primary"
                        placeholder="e.g. 24"
                        type="text"
                      />
                    </div>

                    <div className="space-y-2 group">
                      <label className="font-label-caps text-label-caps text-on-surface-variant uppercase text-[11px] tracking-wider font-semibold block transition-colors group-focus-within:text-gold">
                        Kameez Length (Inches)
                      </label>
                      <input
                        value={kameezLenInput}
                        onChange={(e) => setKameezLenInput(e.target.value)}
                        className="w-full border-0 border-b-[0.5px] border-outline/30 bg-transparent px-0 py-2 focus:ring-0 focus:border-gold transition-all font-body-md text-primary"
                        placeholder="e.g. 42"
                        type="text"
                      />
                    </div>

                    <div className="space-y-2 group">
                      <label className="font-label-caps text-label-caps text-on-surface-variant uppercase text-[11px] tracking-wider font-semibold block transition-colors group-focus-within:text-gold">
                        Trouser Length (Inches)
                      </label>
                      <input
                        value={trouserLenInput}
                        onChange={(e) => setTrouserLenInput(e.target.value)}
                        className="w-full border-0 border-b-[0.5px] border-outline/30 bg-transparent px-0 py-2 focus:ring-0 focus:border-gold transition-all font-body-md text-primary"
                        placeholder="e.g. 38"
                        type="text"
                      />
                    </div>

                    <div className="space-y-2 group">
                      <label className="font-label-caps text-label-caps text-on-surface-variant uppercase text-[11px] tracking-wider font-semibold block transition-colors group-focus-within:text-gold">
                        Waist (Inches)
                      </label>
                      <input
                        value={waist}
                        onChange={(e) => setWaist(e.target.value)}
                        className="w-full border-0 border-b-[0.5px] border-outline/30 bg-transparent px-0 py-2 focus:ring-0 focus:border-gold transition-all font-body-md text-primary"
                        placeholder="e.g. 34"
                        type="text"
                      />
                    </div>
                  </div>

                  <div className="pt-6">
                    <a
                      className="inline-flex items-center gap-2 text-gold font-label-caps text-[12px] hover:gap-4 transition-all font-semibold"
                      href="#"
                    >
                      Don&apos;t know your measurements? See guide{" "}
                      <span className="material-symbols-outlined text-[16px]">
                        arrow_forward
                      </span>
                    </a>
                  </div>

                  <div className="pt-12">
                    <button
                      onClick={handleBack}
                      className="flex items-center gap-3 font-label-caps text-[12px] text-on-surface-variant font-semibold group hover:text-primary transition-all"
                    >
                      <span className="material-symbols-outlined text-[18px] group-hover:-translate-x-1 transition-transform">
                        arrow_back
                      </span>
                      BACK TO SILHOUETTE
                    </button>
                  </div>
                </section>
              )}

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
