import Image from "next/image";
import freshersKit from "@/public/site/freshers-kit.png";
import chapterHoodie from "@/public/site/chapter-hoodie.png";
import Reveal from "./Reveal";
import Stamp from "./Stamp";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { IconArrowUpRight } from "./icons";

const stats = [
  { num: "120+", label: "Campus partners" },
  { num: "500k", label: "Units shipped" },
  { num: "48h", label: "Store go-live", accent: true },
];

export default function About() {
  return (
    <section className="py-[120px]" id="about">
      <div className="container grid items-start gap-[60px] lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal direction="left">
          <span className="eyebrow">About Merch HQ</span>
          <p className="mt-5 font-display text-[clamp(1.5rem,2.6vw,2.15rem)] font-bold leading-[1.24] tracking-tight text-bone-50">
            We help colleges, clubs and chapters turn their identity into merch
            people actually wear.{" "}
            <span className="text-bone-700">
              From the first design to the last delivery, one platform replaces
              the printer, the store and the warehouse.
            </span>
          </p>

          <div className="my-9 flex flex-wrap gap-10">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-[2.6rem] font-extrabold tracking-[-0.03em] text-bone-50">
                  <span className={s.accent ? "text-primary" : undefined}>
                    {s.num}
                  </span>
                </div>
                <div className="mt-1 font-mono text-xs uppercase tracking-[0.08em] text-bone-500">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          <Button asChild variant="default" className="group pl-6">
            <a href="#start">
              Get Started Now
              <span className="-mr-2.5 grid h-[26px] w-[26px] place-items-center rounded-full bg-primary-foreground text-primary transition-transform duration-200 chip-rotate">
                <IconArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </Button>
        </Reveal>

        <Reveal direction="right" delay={80}>
          <div className="grid grid-cols-2 gap-4">
            <Card className="relative min-h-[300px] overflow-hidden rounded-xl">
              <Image
                className="absolute inset-0 h-full w-full object-cover"
                src={freshersKit}
                alt="Freshers' kit apparel bundle"
                fill
                sizes="(max-width: 1024px) 50vw, 280px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 to-transparent" />
              <span className="absolute bottom-4 left-[18px] font-mono text-[0.7rem] uppercase tracking-[0.08em] text-bone-300">
                Freshers&rsquo; Kit &rsquo;26
              </span>
            </Card>
            <Card className="relative min-h-[300px] overflow-hidden rounded-xl">
              <Image
                className="absolute inset-0 h-full w-full object-cover"
                src={chapterHoodie}
                alt="Chapter hoodie drop"
                fill
                sizes="(max-width: 1024px) 50vw, 280px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 to-transparent" />
              <span className="absolute bottom-4 left-[18px] font-mono text-[0.7rem] uppercase tracking-[0.08em] text-bone-300">
                Chapter Hoodie Drop
              </span>
              <Stamp
                style={{ position: "absolute", left: -34, bottom: 40 }}
              />
            </Card>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
