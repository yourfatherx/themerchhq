"use client";

import { useState } from "react";
import Image from "next/image";
import logoMark from "@/public/brand/logo-mark-white.png";
import { Button } from "@/components/ui/button";
import { IconArrowUpRight, IconSearch, IconMenu, IconClose } from "./icons";

const links = [
  ["About", "#about"],
  ["Services", "#services"],
  ["Our Work", "#projects"],
  ["Contact", "#contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink-800/70 backdrop-blur-md backdrop-saturate-150">
      <div className="container">
        <nav
          className="flex h-[74px] items-center justify-between gap-6"
          aria-label="Primary"
        >
          <a
            className="flex items-center gap-3"
            href="#top"
            aria-label="The Merch HQ home"
            onClick={() => setOpen(false)}
          >
            <Image
              className="h-9 w-9 object-contain"
              src={logoMark}
              alt="The Merch HQ mascot"
              width={36}
              height={36}
              priority
            />
            <span className="font-display text-[1.02rem] font-bold uppercase tracking-[0.04em] text-bone-50">
              Merch HQ
            </span>
          </a>

          <div className="ml-auto hidden items-center gap-8 lg:flex">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-sm text-bone-300 transition-colors hover:text-bone-50"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <Button asChild variant="light" className="group hidden pl-6 sm:inline-flex">
              <a href="#start">
                Start a Store
                <span className="-mr-2.5 grid h-[26px] w-[26px] place-items-center rounded-full bg-ink-900 text-bone-50 transition-transform duration-200 chip-rotate">
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="Search"
              className="hidden hover:border-primary hover:bg-primary hover:text-primary-foreground sm:inline-flex"
            >
              <IconSearch className="h-[18px] w-[18px]" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="hover:border-primary hover:bg-primary hover:text-primary-foreground lg:hidden"
            >
              {open ? (
                <IconClose className="h-[18px] w-[18px]" />
              ) : (
                <IconMenu className="h-[18px] w-[18px]" />
              )}
            </Button>
          </div>
        </nav>
      </div>

      {/* Mobile menu — collapses the primary nav under a hamburger */}
      {open && (
        <div className="border-t border-line bg-ink-800/95 backdrop-blur-md lg:hidden">
          <div className="container flex flex-col py-4">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-3.5 text-sm text-bone-300 transition-colors last:border-0 hover:text-bone-50"
              >
                {label}
              </a>
            ))}
            <Button asChild variant="light" className="group mt-4 self-start pl-6">
              <a href="#start" onClick={() => setOpen(false)}>
                Start a Store
                <span className="-mr-2.5 grid h-[26px] w-[26px] place-items-center rounded-full bg-ink-900 text-bone-50 transition-transform duration-200 chip-rotate">
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
