"use client";

import { useEffect, useRef, useState } from "react";

const nav = [
  { href: "#here-are-my-projects", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#interests", label: "Interests" },
  { href: "#internships", label: "Internships" },
];

/**
 * On phones the header takes two rows, so it slides away while reading downward
 * and comes back as soon as the visitor scrolls up. Wider screens keep it fixed.
 */
function useHideOnScrollDown() {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 639.98px)");
    let frame = 0;

    const onScroll = () => {
      if (frame) {
        return;
      }
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        const delta = y - lastY.current;
        if (!narrow.matches || y < 80) {
          setHidden(false);
        } else if (delta > 6) {
          setHidden(true);
        } else if (delta < -6) {
          setHidden(false);
        }
        if (Math.abs(delta) > 6) {
          lastY.current = y;
        }
      });
    };

    lastY.current = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return [hidden, setHidden] as const;
}

export function SiteHeader() {
  const [hidden, setHidden] = useHideOnScrollDown();

  return (
    <header
      className={`sticky top-0 z-40 bg-paper/95 backdrop-blur-sm transition-transform duration-200 ease-out motion-reduce:transition-none ${hidden ? "-translate-y-full" : "translate-y-0"}`}
      onFocusCapture={() => setHidden(false)}
    >
      <div className="flex min-h-14 flex-wrap items-center gap-x-6 px-5 py-1 sm:py-2 md:px-10 lg:px-16">
        <a
          href="#top"
          className="inline-flex min-h-11 items-center font-display text-lg font-medium tracking-tight text-ink"
        >
          Daniel Xing
        </a>
        <nav
          aria-label="Page"
          className="-mx-2 order-last flex w-full items-center justify-between sm:order-none sm:mx-0 sm:w-auto sm:justify-start sm:gap-1"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center px-2 text-sm text-accent underline underline-offset-2 sm:px-3"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="/resume"
          target="_blank"
          rel="noreferrer"
          className="-mr-3 ml-auto inline-flex min-h-11 items-center px-3 text-sm text-accent underline underline-offset-2 sm:mr-0"
        >
          Resume
        </a>
      </div>
    </header>
  );
}
