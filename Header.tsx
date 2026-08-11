"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import Container from "@/components/Container";
import { navigaatio } from "@/lib/site";

export default function Header() {
  const [valikkoAuki, setValikkoAuki] = useState(false);

  useEffect(() => {
    function suljeEscilla(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setValikkoAuki(false);
      }
    }

    window.addEventListener("keydown", suljeEscilla);
    return () => window.removeEventListener("keydown", suljeEscilla);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-raja/70 bg-paperi/85 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 sm:h-20">
          <Link
            href="/"
            className="rounded-sm font-display text-lg font-bold tracking-tight sm:text-xl"
            onClick={() => setValikkoAuki(false)}
          >
            Legginssit<span className="text-puolukka">.fi</span>
          </Link>

          <nav aria-label="Päävalikko" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {navigaatio.map((linkki) => (
                <li key={linkki.href}>
                  <Link
                    href={linkki.href}
                    className="rounded-sm text-sm font-medium text-savu transition-colors hover:text-hiili"
                  >
                    {linkki.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setValikkoAuki((auki) => !auki)}
            aria-expanded={valikkoAuki}
            aria-controls="mobiilivalikko"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-raja bg-lumi text-hiili transition-colors hover:border-hiili/30 md:hidden"
          >
            <span className="sr-only">{valikkoAuki ? "Sulje valikko" : "Avaa valikko"}</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              {valikkoAuki ? (
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </>
              ) : (
                <>
                  <path d="M4 8h16" />
                  <path d="M4 16h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </Container>

      {valikkoAuki ? (
        <nav
          id="mobiilivalikko"
          aria-label="Päävalikko (mobiili)"
          className="border-t border-raja bg-paperi md:hidden"
        >
          <Container>
            <ul className="flex flex-col py-2">
              {navigaatio.map((linkki) => (
                <li key={linkki.href}>
                  <Link
                    href={linkki.href}
                    onClick={() => setValikkoAuki(false)}
                    className="block rounded-lg px-2 py-3.5 text-base font-medium text-hiili transition-colors hover:bg-lumi"
                  >
                    {linkki.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
