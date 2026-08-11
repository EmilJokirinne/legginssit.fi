import Link from "next/link";

import Container from "@/components/Container";

const alatunnisteLinkit = [
  { href: "/#tietoa", label: "Tietoa" },
  { href: "/#yhteystiedot", label: "Yhteystiedot" },
  { href: "/tietosuojaseloste", label: "Tietosuojaseloste" },
];

export default function Footer() {
  return (
    <footer className="border-t border-raja bg-paperi">
      <Container>
        <div className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:py-12">
          <p className="text-sm text-savu">© 2026 Legginssit.fi</p>

          <nav aria-label="Alatunnisteen linkit">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {alatunnisteLinkit.map((linkki) => (
                <li key={linkki.href}>
                  <Link
                    href={linkki.href}
                    className="rounded-sm text-sm text-savu underline-offset-4 transition-colors hover:text-hiili hover:underline"
                  >
                    {linkki.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
