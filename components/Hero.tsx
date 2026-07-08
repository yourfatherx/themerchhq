"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import heroPanel from "@/public/site/hero-panel.png";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { IconArrowUpRight, IconPlay } from "./icons";

gsap.registerPlugin(useGSAP);

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".hero-item", {
          y: 48,
          opacity: 0,
          duration: 0.8,
          stagger: 0.14,
        }).from(
          ".hero-card",
          { scale: 0.94, y: 44, opacity: 0, duration: 0.9 },
          "-=0.4"
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section className="pb-7 pt-16" id="top" ref={sectionRef}>
      <div className="container">
        <div className="mb-8 flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-6">
            <h1 className="hero-item text-[clamp(3rem,11vw,8.4rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em]">
              Campus
            </h1>
            <span className="hero-item hidden h-16 items-center gap-2.5 rounded-full border border-line bg-card py-2 pl-[18px] pr-2 sm:inline-flex">
              <span className="font-mono text-[0.7rem] uppercase leading-tight tracking-[0.12em] text-bone-300">
                Watch
                <br />
                the drop
              </span>
              <button
                className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground transition hover:brightness-110"
                aria-label="Play"
              >
                <IconPlay className="h-[18px] w-[18px]" />
              </button>
            </span>
          </div>
          <div className="hero-item flex flex-wrap items-center gap-6">
            <span className="grid h-[clamp(48px,7vw,82px)] w-[clamp(48px,7vw,82px)] shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
              <IconArrowUpRight className="h-[44%] w-[44%]" />
            </span>
            <h1 className="text-[clamp(3rem,11vw,8.4rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em]">
              Merch HQ
            </h1>
          </div>
        </div>

        <Card className="hero-card relative flex min-h-[340px] items-end overflow-hidden rounded-2xl border-line bg-ink-700">
          <Image
            className="absolute inset-0 h-full w-full object-cover"
            src={heroPanel}
            alt="Folded premium hoodies, tees and a cap in the Merch HQ palette"
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1140px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/40 to-transparent" />
          <div className="relative flex w-full flex-wrap items-end justify-between gap-5 p-[30px]">
            <div className="inline-flex items-center gap-3 rounded-full border border-line bg-ink-800/60 py-2.5 pl-2.5 pr-[18px] backdrop-blur">
              <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-primary text-primary-foreground">
                <IconArrowUpRight className="h-[18px] w-[18px]" />
              </span>
              <p className="max-w-[200px] text-[0.82rem] leading-snug text-bone-100">
                Premium merch &amp; stores for campus, built for 2026
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Badge variant="outline" dot>
                Apparel &amp; Kits
              </Badge>
              <Badge variant="outline" dot>
                Custom Stores
              </Badge>
              <Badge variant="outline" dot>
                Print &amp; Ship
              </Badge>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
