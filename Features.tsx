import type { ReactElement } from "react";

import Container from "@/components/Container";

type Ikoni = (props: { className?: string }) => ReactElement;

const SelkeaIkoni: Ikoni = ({ className }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 7h16" />
    <path d="M4 12h11" />
    <path d="M4 17h7" />
  </svg>
);

const SuomalainenIkoni: Ikoni = ({ className }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17" />
    <path d="M12 3.5c2.2 2.4 3.4 5.4 3.4 8.5s-1.2 6.1-3.4 8.5c-2.2-2.4-3.4-5.4-3.4-8.5S9.8 5.9 12 3.5Z" />
  </svg>
);

const KehittyvaIkoni: Ikoni = ({ className }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 18l5-6 4 3.5L20 6" />
    <path d="M15 6h5v5" />
  </svg>
);

const kortit: { otsikko: string; teksti: string; Ikoni: Ikoni }[] = [
  {
    otsikko: "Selkeä",
    teksti: "Helposti ymmärrettävä ja käyttäjäystävällinen.",
    Ikoni: SelkeaIkoni,
  },
  {
    otsikko: "Suomalainen",
    teksti: "Suomalaisille käyttäjille suunniteltu verkkopalvelu.",
    Ikoni: SuomalainenIkoni,
  },
  {
    otsikko: "Kehittyvä",
    teksti: "Palvelua kehitetään jatkuvasti ja sisältöä lisätään vaiheittain.",
    Ikoni: KehittyvaIkoni,
  },
];

export default function Features() {
  return (
    <section id="periaatteet" className="border-b border-raja">
      <Container>
        <div className="py-20 sm:py-24">
          <p className="text-xs uppercase tracking-[0.14em] text-puolukka">Periaatteet</p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Kolme asiaa, jotka ohjaavat sivuston kehitystä
          </h2>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {kortit.map(({ otsikko, teksti, Ikoni }) => (
              <li
                key={otsikko}
                className="rounded-kortti border border-raja bg-lumi p-7 shadow-pehmea"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-puolukka-vaalea text-puolukka">
                  <Ikoni className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">
                  {otsikko}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-savu">{teksti}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
