import About from "@/components/About";
import Contact from "@/components/Contact";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import { site } from "@/lib/site";

const rakenteinenData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.nimi,
  url: site.url,
  inLanguage: "fi-FI",
  description:
    "Legginssit.fi on suomalainen verkkopalvelu. Tutustu sivustoon ja ota yhteyttä.",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(rakenteinenData) }}
      />
      <Hero />
      <About />
      <Features />
      <Contact />
    </>
  );
}
