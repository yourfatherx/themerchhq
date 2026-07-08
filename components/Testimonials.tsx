import Image from "next/image";
import testimonialAvatar from "@/public/site/testimonial-avatar.png";
import Reveal from "./Reveal";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { IconStar, IconQuote, IconArrowUpRight } from "./icons";

export default function Testimonials() {
  return (
    <section className="py-[120px]" id="clients">
      <div className="container">
        <Reveal className="mb-12 max-w-[620px]">
          <span className="eyebrow">Our Clients Say</span>
          <h2 className="mt-5 text-[clamp(2.1rem,5vw,3.6rem)] tracking-[-0.03em]">
            What campus leaders{" "}
            <span className="text-bone-700">say about us</span>
          </h2>
        </Reveal>

        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal direction="left">
            <div className="font-display text-primary">
              <IconQuote className="h-[110px] w-[110px]" />
            </div>
            <div className="relative mt-5 h-[140px] w-[140px] overflow-hidden rounded-full border border-line-strong bg-card">
              <Image
                className="h-full w-full object-cover"
                src={testimonialAvatar}
                alt="Mensah James, President of the Engineering Society"
                width={140}
                height={140}
              />
            </div>
          </Reveal>

          <Reveal direction="right" delay={80}>
            <div
              className="mb-[22px] inline-flex gap-1 text-primary"
              aria-label="5 out of 5 stars"
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <IconStar key={i} className="h-[18px] w-[18px]" />
              ))}
            </div>
            <p className="font-display text-[clamp(1.3rem,2.4vw,1.9rem)] font-bold leading-[1.3] tracking-tight text-bone-50">
              &ldquo;Merch HQ turned our society logo into a full store in two
              days. Members finally have kit they actually wear — and we raised
              more than we ever did selling hoodies out of a backpack.&rdquo;
            </p>

            <Separator className="my-6" />

            <div className="flex flex-wrap items-center justify-between gap-5">
              <div>
                <strong className="text-base text-bone-50">Mensah James</strong>
                <small className="block font-mono text-[0.7rem] uppercase tracking-[0.06em] text-bone-500">
                  President · Engineering Society
                </small>
              </div>
              <div className="flex gap-2.5">
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Previous"
                  className="rotate-180"
                >
                  <IconArrowUpRight className="h-[18px] w-[18px]" />
                </Button>
                <Button
                  size="icon"
                  aria-label="Next"
                  className="hover:brightness-110"
                >
                  <IconArrowUpRight className="h-[18px] w-[18px]" />
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
