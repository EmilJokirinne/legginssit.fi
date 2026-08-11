import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/Container";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tietosuojaseloste",
  description:
    "Legginssit.fi-sivuston tietosuojaseloste. Sivusto ei tällä hetkellä kerää henkilötietoja.",
  alternates: {
    canonical: "/tietosuojaseloste",
  },
  openGraph: {
    title: "Tietosuojaseloste – Legginssit.fi",
    description:
      "Legginssit.fi-sivuston tietosuojaseloste. Sivusto ei tällä hetkellä kerää henkilötietoja.",
    url: "/tietosuojaseloste",
  },
};

const osiot = [
  {
    otsikko: "Yleistä",
    tekstit: [
      "Legginssit.fi on kehitysvaiheessa oleva suomalainen verkkosivusto. Tämä tietosuojaseloste kuvaa, miten sivustolla käsitellään henkilötietoja.",
      "Seloste päivitetään, kun sivusto alkaa kerätä henkilötietoja tai kun sivustolle lisätään uusia palveluita.",
    ],
  },
  {
    otsikko: "Henkilötietojen käsittely",
    tekstit: [
      "Sivustolla ei tällä hetkellä ole yhteydenottolomaketta, käyttäjätilejä eikä uutiskirjettä, joten sivusto ei kerää henkilötietoja lomakkeiden kautta.",
      "Jos otat yhteyttä sähköpostitse, käsittelemme viestissä antamiasi tietoja vain yhteydenottoosi vastaamiseksi.",
    ],
  },
  {
    otsikko: "Evästeet",
    tekstit: [
      "Sivusto ei käytä seuranta- tai markkinointievästeitä. Jos evästeitä otetaan myöhemmin käyttöön, siitä kerrotaan tällä sivulla.",
    ],
  },
  {
    otsikko: "Oikeutesi",
    tekstit: [
      "Sinulla on oikeus pyytää tietoa siitä, mitä sinua koskevia tietoja käsittelemme, sekä pyytää tietojesi oikaisemista tai poistamista.",
    ],
  },
  {
    otsikko: "Yhteydenotot",
    tekstit: [
      "Tietosuojaan liittyvissä kysymyksissä voit ottaa yhteyttä sähköpostitse.",
    ],
  },
];

export default function Tietosuojaseloste() {
  return (
    <Container>
      <div className="max-w-2xl py-20 sm:py-24">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-sm text-sm font-medium text-savu transition-colors hover:text-hiili"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 6l-6 6 6 6" />
          </svg>
          Takaisin etusivulle
        </Link>

        <h1 className="mt-8 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          Tietosuojaseloste
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-savu">
          Tämä on Legginssit.fi-sivuston tietosuojaselosteen alustava versio.
        </p>

        <div className="mt-12 space-y-10">
          {osiot.map((osio) => (
            <section key={osio.otsikko}>
              <h2 className="font-display text-2xl font-semibold tracking-tight">
                {osio.otsikko}
              </h2>
              {osio.tekstit.map((teksti) => (
                <p key={teksti} className="mt-4 text-base leading-relaxed text-savu">
                  {teksti}
                </p>
              ))}
            </section>
          ))}

          <p className="text-base leading-relaxed text-savu">
            Sähköposti:{" "}
            <a
              href={`mailto:${site.sahkoposti}`}
              className="rounded-sm font-medium text-hiili underline decoration-puolukka decoration-2 underline-offset-4 transition-colors hover:text-puolukka"
            >
              {site.sahkoposti}
            </a>
          </p>
        </div>
      </div>
    </Container>
  );
}
