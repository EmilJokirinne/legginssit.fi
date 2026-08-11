import Container from "@/components/Container";

export default function About() {
  return (
    <section id="tietoa" className="border-b border-raja bg-lumi">
      <Container>
        <div className="grid gap-8 py-20 sm:py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.14em] text-puolukka">Tietoa</p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Tietoa Legginssit.fi:stä
            </h2>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <p className="text-lg leading-relaxed text-hiili">
              Legginssit.fi on suomalainen verkkoprojekti, jonka tavoitteena on tarjota
              selkeää ja luotettavaa sisältöä suomeksi. Sivusto on vielä alkuvaiheessa.
            </p>
            <p className="mt-5 text-base leading-relaxed text-savu">
              Sivustoa rakennetaan rauhassa ja huolella: sisältö julkaistaan vasta, kun se on
              valmista ja hyödyllistä lukijalle. Uusista osioista kerrotaan tällä sivulla.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
