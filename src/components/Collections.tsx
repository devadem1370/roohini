"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";

const collectionItems = [
  {
    id: 1,
    tag: "EID · FORMAL",
    title: "The Karandi Suit",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBhjMif4NVROIfSeAiZYKhRR839D4-qwRssV4iwUZjBr5d8OWN22V-sDC0CEEJhBQIAeKpQBOiPIBawqIxHpAomrxKVRvRvHdiHuDCxqsVV3JsU4z7-xUpeWh196ZS6wwRyJZmx7cv-Yag1uYVMgrTWS7x2f9DTgSywjQvrJPIxEpQ8y0px87W_8GjS-9l2g0grST9jat6OnnkfyBMxBuedbx40q8XKUDb27QA7CmoxSCf3HsaXaBA9gs9o5YAJjcoQvT3QDYYFcA",
    delay: 100,
  },
  {
    id: 2,
    tag: "DAILY · MINIMAL",
    title: "Shadow Embroidery",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCn4XQ1l_Mm0vMKWHfB2UfJXIsD4JtBdAQBe3qB2bxitNbL3sL9HkrkG5heSu9_93Ypto8mgpg_B8Cq43fFGm3YlUac18iRmLONrx2XWPcu0LmF9qJdbVF-wtyczB78WwZcbxrpYRrvzlg76LymntIUSW_8IwcIndxiKtatZQqx21_bhcQngwnMcUNXsA6PIhyZoIXduedbs3669EGfRoBvak0FZQwDZUWNGuq-tES40VN0mj1zi5ECRvADjvhqv_kTVneqFlz3GBg",
    delay: 200,
  },
  {
    id: 3,
    tag: "HERITAGE · CEREMONY",
    title: "Sage Linen Tunic",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAPFcuH1M6Z8he4Qy0VIKvqG9i5lyXf63TV6fzy_rsQfUKEky7uhHnFmrNxS-l1-OX8zmqIVlGRFNEUw9puLyFmhcKMCZ_LH2TRltODAXOQIP1pMqVuB_Ebxk3o42SQX9Hynx_UA6pqej-0cQXMT9NPtyyROaRV4Fz2XtO8B3LtzS0GrT6cXAmqVZvCon4LThO06zAumHEK4GxmoIziEv3xpp-SXoytIss8R495uoxUR8Ok4HQ72y3hNZGbCH_ul9Zoj1a48O61DCg",
    delay: 300,
  },
  {
    id: 4,
    tag: "SUMMER · EDITORIAL",
    title: "Classic Egyptian Cotton",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDwfEzK8A1VvkwsTrxSqvEgfHOKzlMCRgn_Mx_VKhWQtS2nzwSzCDAt5rmlhR_ZxQiNI5fjT18a6-3OAZY5lSzIltqvwH0SkunTclHqjFOQwzSsEki5zCQLOALAwEgRcjHx0YzpESExiZekPQF_SAq-eEI_HSe_6oqn1O-eBs5HG5ap0OfeIgOXiLARiQtrFOlQj6t1QRSE9jg48z4hhYaz5pxwdhXDUUGFCaGvoo9BidBISpMFPdINu1eL6cIlDck3WcfEFG6rj-E",
    delay: 400,
  },
];

export default function Collections() {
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
    <section className="py-40 bg-surface-container-lowest animate-[fadeIn_1s_ease]" ref={containerRef}>
      <div className="max-w-container-max mx-auto px-margin-desktop">
        <div className="flex justify-between items-end mb-20 fade-up">
          <h2 className="font-headline-lg text-[42px] text-charcoal leading-none italic">
            The Collections
          </h2>
          <a
            className="font-label-caps text-[12px] text-primary border-b-[0.5px] border-primary pb-1 hover:text-gold hover:border-gold transition-all"
            href="#"
          >
            VIEW ALL SERIES
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {collectionItems.map((item) => (
            <div
              key={item.id}
              className="group cursor-pointer fade-up"
              style={{ transitionDelay: `${item.delay}ms` }}
            >
              <div className="relative aspect-[3/4] overflow-hidden border-[0.5px] border-transparent group-hover:border-gold/40 transition-all duration-700">
                <Image
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  src={item.src}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="mt-8 text-center px-4">
                <p className="font-label-caps text-[10px] text-gold tracking-widest mb-2">
                  {item.tag}
                </p>
                <h4 className="font-headline-md text-primary mb-2">
                  {item.title}
                </h4>
                <a
                  className="inline-block font-body-md text-[13px] text-on-surface-variant italic hover:text-primary transition-colors"
                  href="/customize"
                >
                  Customise this →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
