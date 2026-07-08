import Reveal from "./Reveal";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  IconBrand,
  IconInterface,
  IconSocial,
  IconGrowth,
  IconArrowUpRight,
} from "./icons";

const services = [
  {
    icon: IconBrand,
    title: "Merch Design Studio",
    desc: "Logo to full apparel line — tees, hoodies, caps and accessories.",
  },
  {
    icon: IconInterface,
    title: "Custom Storefronts",
    desc: "A branded online store for your college, club or chapter.",
    active: true,
  },
  {
    icon: IconSocial,
    title: "Print & Fulfilment",
    desc: "On-demand printing, packing and delivery to every buyer.",
  },
  {
    icon: IconGrowth,
    title: "Fundraising Tools",
    desc: "Set your margin and turn merch into a revenue stream.",
  },
];

export default function Services() {
  return (
    <section className="py-[120px]" id="services">
      <div className="container grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal direction="left" className="max-w-[620px]">
          <span className="eyebrow">What We Offer</span>
          <h2 className="mt-5 text-[clamp(2.1rem,5vw,3.6rem)] tracking-[-0.03em]">
            Services designed{" "}
            <span className="text-bone-700">for campus growth</span>
          </h2>
          <Button asChild variant="outline" className="group mt-7">
            <a href="#services">
              View All Services
              <span className="-mr-2.5 grid h-[26px] w-[26px] place-items-center rounded-full bg-secondary text-bone-100 transition-transform duration-200 chip-rotate">
                <IconArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </Button>
        </Reveal>

        <Reveal direction="right" stagger={0.12} className="flex flex-col gap-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Card
                key={s.title}
                lift
                className={cn(
                  "flex items-center gap-5 rounded-xl px-7 py-6",
                  s.active && "border-primary bg-primary"
                )}
              >
                <div
                  className={cn(
                    "grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line-strong text-bone-100",
                    s.active &&
                      "border-transparent bg-primary-foreground text-primary"
                  )}
                >
                  <Icon className="h-[22px] w-[22px]" />
                </div>
                <div className="flex-1">
                  <h3
                    className={cn(
                      "text-xl uppercase tracking-tight",
                      s.active && "text-primary-foreground"
                    )}
                  >
                    {s.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-1 text-sm text-bone-300",
                      s.active && "text-white/80"
                    )}
                  >
                    {s.desc}
                  </p>
                </div>
                <span
                  className={cn(
                    "font-mono text-sm text-bone-500",
                    s.active && "text-primary-foreground"
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </Card>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
