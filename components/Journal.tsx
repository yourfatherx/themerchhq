import Image from "next/image";
import journalClubs from "@/public/site/journal-clubs.png";
import journalStorefront from "@/public/site/journal-storefront.png";
import Reveal from "./Reveal";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { IconArrowDown, IconArrowUpRight } from "./icons";

const articles = [
  {
    cat: "Campus Life",
    date: "Jul 02, 2026",
    title: "Five merch ideas that empower student clubs to grow faster",
    img: journalClubs,
  },
  {
    cat: "Playbook",
    date: "Jun 24, 2026",
    title: "Why every chapter needs a strong digital storefront",
    img: journalStorefront,
  },
];

export default function Journal() {
  return (
    <section className="py-[120px]" id="journal">
      <div className="container">
        <div className="mb-14 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <Reveal className="max-w-[620px]">
            <span className="eyebrow">Latest Articles</span>
            <h2 className="mt-5 text-[clamp(2.1rem,5vw,3.6rem)] tracking-[-0.03em]">
              Learn from the{" "}
              <span className="text-bone-700">Merch HQ journal</span>
            </h2>
          </Reveal>
          <Reveal>
            <Button
              variant="outline"
              size="icon"
              aria-label="More articles"
              className="hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              <IconArrowDown className="h-[18px] w-[18px]" />
            </Button>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {articles.map((a, i) => (
            <Reveal key={a.title} delay={i * 80} direction={i % 2 ? "right" : "left"}>
              <Card lift className="grid grid-cols-1 gap-5 rounded-xl p-[18px] hover:border-line-strong sm:grid-cols-[150px_1fr]">
                <div className="relative min-h-[130px] overflow-hidden rounded-lg bg-ink-700">
                  <Image
                    className="absolute inset-0 h-full w-full object-cover"
                    src={a.img}
                    alt={a.title}
                    fill
                    sizes="150px"
                  />
                </div>
                <div className="flex flex-col">
                  <div className="mb-3 flex items-center gap-2.5 font-mono text-[0.66rem] uppercase tracking-[0.06em] text-bone-500">
                    <Badge variant="accent">{a.cat}</Badge>
                    <span>{a.date}</span>
                  </div>
                  <h3 className="mb-auto text-[1.1rem] uppercase leading-tight">
                    {a.title}
                  </h3>
                  <a
                    href="#journal"
                    className="mt-4 inline-flex items-center gap-2 text-[0.82rem] font-semibold text-bone-300"
                  >
                    Read More{" "}
                    <IconArrowUpRight className="h-[15px] w-[15px] text-primary" />
                  </a>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
