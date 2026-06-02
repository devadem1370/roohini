"use client";

import React, { useEffect, useRef } from "react";

export default function Testimonials() {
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

  return (
    <section className="py-40 bg-background" ref={containerRef}>
      <div className="max-w-4xl mx-auto px-margin-mobile">
        <div className="space-y-32">
          {/* Quote 1 */}
          <div className="text-center fade-up">
            <div className="h-[0.5px] w-24 bg-gold/40 mx-auto mb-12" />
            <blockquote className="font-headline-md text-2xl italic text-primary leading-relaxed mb-8">
              &ldquo;The fit is impeccable. It&apos;s rare to find a service that understands the nuances of a traditional silhouette while maintaining such modern precision.&rdquo;
            </blockquote>
            <cite className="font-label-caps text-[11px] text-on-surface-variant tracking-[0.2em] not-italic">
              &mdash; AHMED R. (LAHORE)
            </cite>
            <div className="h-[0.5px] w-24 bg-gold/40 mx-auto mt-12" />
          </div>

          {/* Quote 2 */}
          <div className="text-center fade-up" style={{ transitionDelay: "150ms" }}>
            <div className="h-[0.5px] w-24 bg-gold/40 mx-auto mb-12" />
            <blockquote className="font-headline-md text-2xl italic text-primary leading-relaxed mb-8">
              &ldquo;From the texture of the linen to the weight of the buttons, every detail feels considered. Truly the finest bespoke experience I&apos;ve had.&rdquo;
            </blockquote>
            <cite className="font-label-caps text-[11px] text-on-surface-variant tracking-[0.2em] not-italic">
              &mdash; ZAIN M. (DUBAI)
            </cite>
            <div className="h-[0.5px] w-24 bg-gold/40 mx-auto mt-12" />
          </div>
        </div>
      </div>
    </section>
  );
}
