import Container from "@/components/Container";
import { site } from "@/lib/site";

export default function Contact() {
  return (
    <section id="yhteystiedot" className="bg-lumi">
      <Container>
        <div className="grid gap-10 py-20 sm:py-24 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.14em] text-puolukka">Yhteystiedot</p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Ota yhteyttä
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-savu sm:text-lg">
              Onko sinulla kysyttävää tai haluatko ottaa yhteyttä? Lähetä meille viesti.
            </p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div className="rounded-kortti border border-raja bg-paperi p-7 shadow-pehmea sm:p-8">
              <p className="text-xs uppercase tracking-[0.14em] text-savu">Sähköposti</p>
              <a
                href={`mailto:${site.sahkoposti}`}
                className="mt-3 inline-block break-all rounded-sm font-display text-2xl font-semibold tracking-tight text-hiili underline decoration-puolukka decoration-2 underline-offset-[6px] transition-colors hover:text-puolukka sm:text-[1.7rem]"
              >
                {site.sahkoposti}
              </a>
              <p className="mt-5 text-sm leading-relaxed text-savu">
                Viestit ohjautuvat suoraan sähköpostiin. Sivustolla ei ole yhteydenottolomaketta.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
