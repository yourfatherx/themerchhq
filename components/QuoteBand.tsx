import Reveal from "./Reveal";
import { Card } from "@/components/ui/card";
import { IconPlay } from "./icons";

export default function QuoteBand() {
  return (
    <section className="py-[88px]">
      <div className="container">
        <Reveal direction="scale">
          <Card className="relative flex min-h-[360px] items-center overflow-hidden rounded-2xl border-line bg-ink-700 p-12">
            <div className="bg-glow absolute inset-0" />
            <div className="relative flex w-full flex-wrap items-center justify-between gap-8">
              <div>
                <h3 className="max-w-[15ch] text-[clamp(1.4rem,2.6vw,2.1rem)] uppercase leading-tight">
                  We help campus groups sell merch without the hassle of stock
                </h3>
                <div className="mt-[22px] inline-flex items-center gap-3">
                  <span className="grid h-[42px] w-[42px] place-items-center rounded-full bg-primary font-display text-[0.95rem] font-bold text-primary-foreground">
                    AR
                  </span>
                  <div>
                    <strong className="text-[0.95rem] text-bone-50">
                      Amara Reyes
                    </strong>
                    <small className="block font-mono text-[0.68rem] uppercase tracking-[0.06em] text-bone-500">
                      Society President
                    </small>
                  </div>
                </div>
              </div>
              <button className="inline-flex items-center gap-3 rounded-full bg-bone-50 py-2 pl-2 pr-5 font-semibold text-ink-900">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground">
                  <IconPlay className="h-[18px] w-[18px]" />
                </span>
                Play Video
              </button>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
