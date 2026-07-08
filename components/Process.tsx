import Reveal from "./Reveal";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  IconIdea,
  IconPencil,
  IconCode,
  IconRocket,
  IconArrowUpRight,
  IconTee,
} from "./icons";

const steps = [
  {
    icon: IconIdea,
    title: "Design & Plan",
    desc: "Send your logo. We mock up a full merch line in your colours.",
  },
  {
    icon: IconPencil,
    title: "Build Your Store",
    desc: "We spin up a branded storefront — you set products and prices.",
    accent: true,
  },
  {
    icon: IconCode,
    title: "Print & Ship",
    desc: "Orders print on demand and ship straight to each buyer.",
  },
  {
    icon: IconRocket,
    title: "Launch & Grow",
    desc: "Share the link, track sales and collect your margin.",
  },
];

// Card column centres (x) and top (y) in the connector viewBox. Even-index
// cards sit lower (larger y) than the raised odd-index cards, matching the
// staggered layout — so each dashed branch lands exactly on its card.
const connectors = [
  { x: 125, y: 178 },
  { x: 375, y: 150 },
  { x: 625, y: 178 },
  { x: 875, y: 150 },
];

export default function Process() {
  return (
    <section className="py-[120px]" id="how">
      <div className="container">
        <div className="mb-16 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <Reveal className="max-w-[620px]">
            <span className="eyebrow">How It Works</span>
            <h2 className="mt-5 text-[clamp(2.1rem,5vw,3.6rem)] leading-[1.05] tracking-[-0.03em]">
              The simple process
              <br />
              <span className="text-bone-700">for powerful results</span>
            </h2>
          </Reveal>
          <Reveal>
            <a
              href="#start"
              className="group inline-flex items-center gap-2 border-b-2 border-bone-50 pb-1 font-display text-sm font-bold text-bone-50 transition-colors hover:border-primary hover:text-primary"
            >
              Start Your Store
              <IconArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>

        {/* Central hub */}
        <div className="grid place-items-center">
          <div className="grid h-[74px] w-[74px] place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_0_0_10px_rgba(255,7,58,0.12)]">
            <IconTee className="h-8 w-8" />
          </div>
        </div>

        {/* Connectors + cards */}
        <div className="relative">
          <svg
            className="pointer-events-none absolute inset-x-0 top-0 hidden h-[178px] w-full lg:block"
            viewBox="0 0 1000 178"
            preserveAspectRatio="none"
            aria-hidden
          >
            {connectors.map((c) => (
              <path
                key={c.x}
                d={`M500 6 C 500 96, ${c.x} 70, ${c.x} ${c.y}`}
                fill="none"
                stroke="#3b3734"
                strokeWidth={1.5}
                strokeDasharray="5 7"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>

          <div className="grid grid-cols-1 items-start gap-[18px] sm:grid-cols-2 lg:grid-cols-4 lg:pt-[150px]">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal
                  key={s.title}
                  delay={i * 70}
                  direction="scale"
                  className={cn(i % 2 === 0 ? "lg:mt-[28px]" : "lg:mt-0")}
                >
                  <Card
                    lift
                    className={cn(
                      "relative h-full rounded-2xl px-6 py-8 text-center shadow-[0_24px_48px_-28px_rgba(0,0,0,0.7)]",
                      s.accent && "border-primary bg-primary"
                    )}
                  >
                    <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full border border-line-strong bg-ink-900 text-bone-50">
                      <Icon className="h-[26px] w-[26px]" />
                    </div>
                    <h4
                      className={cn(
                        "mb-2.5 font-display text-[1.15rem] font-bold text-bone-50",
                        s.accent && "text-primary-foreground"
                      )}
                    >
                      {s.title}
                    </h4>
                    <p
                      className={cn(
                        "text-[0.85rem] leading-relaxed text-bone-300",
                        s.accent && "text-white/85"
                      )}
                    >
                      {s.desc}
                    </p>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
