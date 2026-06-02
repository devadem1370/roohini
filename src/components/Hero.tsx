import React from "react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-end min-h-[108vh]">
      {/* Background Image using optimized Next.js Image */}
      <div className="absolute inset-0 z-0">
        <Image
          alt="Roohini Atelier Bespoke Menswear Photography"
          className="w-full h-full object-cover object-[75%_center] md:object-center"
          src="/hero.jpg"
          fill
          priority
          unoptimized
          style={{ objectFit: "cover" }}
        />
      </div>

      {/* Dark gradient overlay */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, rgba(8,6,4,0.78) 0%, rgba(8,6,4,0.45) 48%, rgba(8,6,4,0) 72%)",
        }}
      />

      <div className="relative z-10 px-margin-desktop max-w-container-max w-full mx-auto" style={{ bottom: "18%" }}>
        <div className="max-w-4xl space-y-0">
          <h1 className="font-headline-lg italic text-[72px] leading-[1.1] tracking-tight text-[#F5F0E8]">
            <span className="line-reveal block">
              <span
                className="line-reveal-inner"
                style={{
                  fontFamily: "var(--font-eb-garamond), serif",
                  fontStyle: "italic",
                  color: "#F5F0E8",
                  lineHeight: 1.05,
                  textShadow: "0 2px 24px rgba(0,0,0,0.45)",
                }}
              >
                Tailored for the man
              </span>
            </span>
            <span className="line-reveal block">
              <span
                className="line-reveal-inner"
                style={{
                  fontFamily: "var(--font-eb-garamond), serif",
                  fontStyle: "italic",
                  color: "#F5F0E8",
                  lineHeight: 1.05,
                  textShadow: "0 2px 24px rgba(0,0,0,0.45)",
                  animationDelay: "200ms",
                }}
              >
                who knows himself.
              </span>
            </span>
          </h1>

          {/* Gold Rule */}
          <div className="w-[40px] h-[1px] bg-gold my-[13px]" />

          <p className="font-body-md text-[15px] max-w-md line-reveal text-[#F5F0E8]/80">
            <span
              className="line-reveal-inner"
              style={{ animationDelay: "400ms" }}
            >
              Custom shalwar kameez, made to your measure. Crafted with South Asian heritage and contemporary precision.
            </span>
          </p>

          <div className="pt-8 line-reveal">
            <div
              className="line-reveal-inner"
              style={{ display: "inline-block", animationDelay: "600ms" }}
            >
              <a
                className="inline-flex items-center gap-4 px-[28px] py-[12px] border border-[#F5F0E8] rounded-full font-body-md text-[12px] uppercase tracking-[0.15em] text-[#F5F0E8] hover:bg-[#F5F0E8] hover:text-[#2c4a3e] transition-all duration-500 group"
                href="/customize"
              >
                <span>Design your suit</span>
                <span className="material-symbols-outlined text-[14px] leading-none group-hover:translate-x-1 transition-transform flex items-center justify-center">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-cue absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
        <div className="w-[1px] h-[36px] bg-[#F5F0E8]/40" />
        <div className="scroll-dot mt-2 w-1 h-1 bg-[#F5F0E8]/40 rounded-full" />
      </div>
    </section>
  );
}
