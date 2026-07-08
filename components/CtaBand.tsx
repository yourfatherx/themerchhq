import Reveal from "./Reveal";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { IconPhone, IconArrowUpRight } from "./icons";

export default function CtaBand() {
  return (
    <section className="py-[120px]" id="start">
      <div className="container">
        <Reveal direction="scale">
          <Card className="relative overflow-hidden rounded-2xl border-line bg-ink-700 px-8 py-14 sm:px-14 sm:py-20">
            <div
              className="pointer-events-none absolute -right-16 top-1/2 h-[460px] w-[460px] -translate-y-1/2 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,7,58,0.16), transparent 60%)",
              }}
              aria-hidden
            >
              <span className="absolute inset-0 rounded-full border border-line-strong" />
              <span className="absolute inset-[70px] rounded-full border border-line-strong" />
            </div>
            <div className="relative flex flex-wrap items-center justify-between gap-10">
              <h2 className="text-[clamp(2.4rem,6vw,5rem)] font-extrabold uppercase tracking-[-0.03em]">
                Let&rsquo;s make <br />
                <span className="text-bone-700">merch</span> together
              </h2>
              <div className="flex flex-col items-start gap-[18px]">
                <a
                  className="inline-flex items-center gap-3 rounded-full bg-primary py-2.5 pl-2.5 pr-5 font-bold text-primary-foreground"
                  href="tel:+10234567890"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-primary-foreground text-primary">
                    <IconPhone className="h-[18px] w-[18px]" />
                  </span>
                  <span>
                    <small className="block font-mono text-[0.62rem] tracking-[0.06em] opacity-80">
                      Call the HQ
                    </small>
                    023 456 7890
                  </span>
                </a>
                <Button asChild variant="light" size="lg" className="group pl-6">
                  <a href="#contact">
                    Start a Store
                    <span className="-mr-2.5 grid h-[30px] w-[30px] place-items-center rounded-full bg-ink-900 text-bone-50 transition-transform duration-200 chip-rotate">
                      <IconArrowUpRight className="h-4 w-4" />
                    </span>
                  </a>
                </Button>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
