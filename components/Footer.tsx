import Image from "next/image";
import logoMark from "@/public/brand/logo-mark-white.png";
import { Separator } from "@/components/ui/separator";
import { IconInstagram, IconX, IconLinkedin } from "./icons";

const columns = [
  {
    title: "Links",
    links: ["Home", "About Us", "Our Work", "Journal", "Contact"],
  },
  {
    title: "Services",
    links: ["Merch Design", "Custom Stores", "Print & Fulfilment", "Fundraising"],
  },
];

const socials = [
  { icon: IconInstagram, label: "Instagram" },
  { icon: IconX, label: "X" },
  { icon: IconLinkedin, label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="mt-2 border-t border-line bg-ink-900 pb-9 pt-[76px]" id="contact">
      <div className="container">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.6fr_0.8fr_0.8fr_1.2fr]">
          <div>
            <a
              className="mb-[18px] flex items-center gap-3"
              href="#top"
              aria-label="The Merch HQ home"
            >
              <Image
                className="h-9 w-9 object-contain"
                src={logoMark}
                alt="The Merch HQ mascot"
                width={36}
                height={36}
              />
              <span className="font-display text-[1.02rem] font-bold uppercase tracking-[0.04em] text-bone-50">
                Merch HQ
              </span>
            </a>
            <p className="mb-[22px] max-w-[30ch] text-sm text-bone-500">
              Merch and custom online stores for colleges, clubs and student
              chapters — designed, printed and shipped from one place.
            </p>
            <form
              className="flex max-w-[320px] gap-2"
              action="#"
              aria-label="Subscribe"
            >
              <input
                type="email"
                placeholder="Your email"
                aria-label="Email address"
                className="flex-1 rounded-full border border-line bg-ink-700 px-[18px] py-3 text-sm text-bone-100 placeholder:text-bone-700 focus:border-primary focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-primary px-5 font-semibold text-primary-foreground"
              >
                Subscribe
              </button>
            </form>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h5 className="mb-[18px] font-mono text-[0.7rem] font-medium uppercase tracking-[0.1em] text-bone-500">
                {col.title}
              </h5>
              {col.links.map((link) => (
                <a
                  href="#"
                  key={link}
                  className="block py-1.5 text-sm text-bone-300 transition-colors hover:text-bone-50"
                >
                  {link}
                </a>
              ))}
            </div>
          ))}

          <div>
            <h5 className="mb-[18px] font-mono text-[0.7rem] font-medium uppercase tracking-[0.1em] text-bone-500">
              Contact Info
            </h5>
            {[
              ["hq@themerchhq.com", "mailto:hq@themerchhq.com"],
              ["Unit 5, Campus Works, NW1", "#"],
              ["+1 (023) 456 7890", "tel:+10234567890"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="block py-1.5 text-sm text-bone-300 transition-colors hover:text-bone-50"
              >
                {label}
              </a>
            ))}
            <div className="mt-4 flex gap-2.5">
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="grid h-[38px] w-[38px] place-items-center rounded-full border border-line text-bone-300 transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <Icon className="h-[17px] w-[17px]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <Separator className="mt-14" />

        <div className="flex flex-col items-start justify-between gap-4 pt-6 sm:flex-row sm:items-center">
          <p className="text-[0.82rem] text-bone-700">
            © {new Date().getFullYear()} The Merch HQ. All rights reserved.
          </p>
          <p className="inline-flex gap-[18px] text-[0.82rem] text-bone-700">
            <a href="#" className="hover:text-bone-50">
              Terms &amp; Conditions
            </a>
            <a href="#" className="hover:text-bone-50">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
