import Image, { StaticImageData } from "next/image";
import collegeStore from "@/public/site/project-college-store.png";
import robotics from "@/public/site/project-robotics.png";
import debate from "@/public/site/project-debate.png";
import springfest from "@/public/site/project-springfest.png";
import Reveal from "./Reveal";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  IconTee,
  IconStore,
  IconBrand,
  IconGrowth,
  IconArrowUpRight,
  IconSpark,
} from "./icons";

type Project = {
  title: string;
  glyph: (p: React.SVGProps<SVGSVGElement>) => React.ReactElement;
  labels: string[];
  img: StaticImageData;
  big?: boolean;
};

const filters = ["Storefronts", "Branding", "Web Stores"];

const projects: Project[] = [
  {
    title: "Northgate College Store",
    glyph: IconStore,
    labels: ["Storefront", "Branding"],
    img: collegeStore,
    big: true,
  },
  {
    title: "Robotics Club Drop",
    glyph: IconTee,
    labels: ["Branding"],
    img: robotics,
  },
  {
    title: "Debate Society Kit",
    glyph: IconBrand,
    labels: ["Fundraising"],
    img: debate,
  },
  {
    title: "Spring Fest ’26 Merch",
    glyph: IconGrowth,
    labels: ["Storefront", "Apparel"],
    img: springfest,
    big: true,
  },
];

function ProjectCard({ p, delay }: { p: Project; delay: number }) {
  const Glyph = p.glyph;
  return (
    <Reveal delay={delay} direction="scale" className={cn("min-w-0", p.big ? "lg:col-span-3" : "lg:col-span-2")}>
      {/* Media panel */}
      <div
        className={cn(
          "group relative overflow-hidden rounded-2xl border border-line",
          p.big ? "aspect-[16/9]" : "aspect-[16/10]"
        )}
      >
        <Image
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          src={p.img}
          alt={p.title}
          fill
          sizes="(max-width: 1024px) 100vw, 640px"
        />
        <div className="bg-halftone absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/20 to-ink-900/10" />
        {/* Icon badge, top-left */}
        <div className="absolute left-6 top-6 grid h-[52px] w-[52px] place-items-center rounded-[13px] border border-line-strong bg-ink-900/60 text-primary backdrop-blur-sm">
          <Glyph className="h-[26px] w-[26px]" />
        </div>

        {/* Floating arrow button on big cards */}
        {p.big && (
          <a
            href="#start"
            aria-label={`View ${p.title}`}
            className="absolute bottom-6 right-6 grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-200 hover:scale-105"
          >
            <IconArrowUpRight className="h-6 w-6" />
          </a>
        )}
      </div>

      {/* Caption below the panel */}
      <div className="mt-4 flex items-center justify-between gap-4">
        <h3 className="font-display text-[1.35rem] font-bold text-bone-50">
          {p.title}
        </h3>
        <div className="flex shrink-0 flex-wrap justify-end gap-2">
          {p.labels.map((l) => (
            <Badge key={l} variant="soft">
              {l}
            </Badge>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section className="py-[120px]" id="projects">
      <div className="container">
        <div className="mb-14 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-start">
          <Reveal className="max-w-[620px]">
            <span className="eyebrow">Projects That Built Success</span>
            <h2 className="mt-5 text-[clamp(2.4rem,6vw,4.4rem)] uppercase leading-[0.95] tracking-[-0.03em]">
              Recent Work
            </h2>
          </Reveal>
          <Reveal className="flex flex-wrap gap-2.5 sm:justify-end">
            {filters.map((f, i) => (
              <button
                key={f}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg border border-line-strong px-4 py-2.5 text-sm text-bone-300 transition-colors hover:border-bone-500 hover:text-bone-50",
                  i === 0 && "border-primary bg-primary text-primary-foreground hover:border-primary hover:text-primary-foreground"
                )}
              >
                <IconSpark className="h-3.5 w-3.5" />
                {f}
              </button>
            ))}
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 lg:grid-cols-5">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} p={p} delay={(i % 2) * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}
