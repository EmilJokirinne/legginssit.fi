import Container from "@/components/Container";
import { site } from "@/lib/site";

const tiedot = [
  { termi: "Verkkotunnus", selite: "legginssit.fi" },
  { termi: "Kieli", selite: "Suomi" },
  { termi: "Sähköposti", selite: site.sahkoposti },
];

export default function Hero() {
  return (
    <section id="etusivu" className="relative overflow-hidden border-b border-raja">
      <div aria-hidden="true" className="ribbi pointer-events-none absolute inset-0" />

      <Container className="relative">
        <div className="grid gap-14 py-20 sm:py-28 lg:grid-cols-12 lg:gap-8 lg:py-36">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-raja bg-lumi px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-savu">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-puolukka"
              />
              Sivusto rakenteilla
            </p>

            <h1 className="mt-7 font-display text-[2.9rem] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              Legginssit<span className="text-puolukka">.fi</span>
            </h1>

            <p className="mt-6 max-w-xl font-display text-xl leading-snug text-hiili sm:text-2xl">
              Yksinkertainen ja selkeä verkkopalvelu suomalaisille.
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-savu sm:text-lg">
              Legginssit.fi on suomalainen verkkosivusto, jota rakennetaan parhaillaan.
              Sivustolle lisätään sisältöä ja palveluita vaiheittain.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#yhteystiedot"
                className="inline-flex items-center justify-center rounded-full bg-puolukka px-7 py-3.5 text-base font-medium text-lumi shadow-pehmea transition-colors hover:bg-puolukka-tumma"
              >
                Ota yhteyttä
              </a>

              <a
                href="#tietoa"
                className="inline-flex items-center justify-center gap-2 rounded-full px-2 py-3 text-base font-medium text-hiili underline-offset-4 transition-colors hover:text-puolukka hover:underline sm:px-4"
              >
                Lue lisää sivustosta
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
                  <path d="M12 5v14" />
                  <path d="M6 13l6 6 6-6" />
                </svg>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <dl className="border-t border-raja lg:border-l lg:border-t-0 lg:pl-8">
              {tiedot.map((tieto) => (
                <div
                  key={tieto.termi}
                  className="flex items-baseline justify-between gap-6 border-b border-raja py-4 lg:block lg:border-b-0 lg:py-3"
                >
                  <dt className="text-xs uppercase tracking-[0.14em] text-savu">
                    {tieto.termi}
                  </dt>
                  <dd className="font-display text-base font-medium text-hiili lg:mt-1 lg:text-lg">
                    {tieto.selite}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
