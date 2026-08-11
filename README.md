# Legginssit.fi

Kevyt, suomenkielinen laskeutumissivu verkkotunnukselle **legginssit.fi**.
Next.js 16 (App Router), React 19, TypeScript ja Tailwind CSS. Ei taustajärjestelmää,
ei tietokantaa, ei ympäristömuuttujia.

Versiot on valittu niin, että projektissa ei ole tunnettuja tietoturva-aukkoja:
`next@^16.3.0` ja `react@^19.2.3` sisältävät korjaukset RSC-haavoittuvuuksiin
(mm. CVE-2025-66478), joita vanhemmat 15.x-versiot eivät sisällä. Vercel estää
haavoittuvien versioiden julkaisun automaattisesti.

## Projektin rakenne

```
legginssit-fi/
├── app/
│   ├── globals.css               # Tailwind + perustyylit, fokus, prefers-reduced-motion
│   ├── icon.svg                  # Favicon ("L" + korostuspiste)
│   ├── layout.tsx                # <html lang="fi">, fontit, metatiedot, Header + Footer
│   ├── opengraph-image.tsx       # Automaattisesti generoitava OG-kuva (1200×630)
│   ├── page.tsx                  # Etusivu: Hero, About, Features, Contact + JSON-LD
│   ├── robots.ts                 # /robots.txt
│   ├── sitemap.ts                # /sitemap.xml
│   └── tietosuojaseloste/
│       └── page.tsx              # /tietosuojaseloste
├── components/
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Container.tsx             # Yhtenäinen sivun leveys ja reunapehmusteet
│   ├── Features.tsx
│   ├── Footer.tsx
│   ├── Header.tsx                # Ainoa client-komponentti (mobiilivalikko)
│   └── Hero.tsx
├── lib/
│   └── site.ts                   # Sivuston perustiedot ja navigaatio
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

## Suunnittelujärjestelmä

Värit määritellään tiedostossa `tailwind.config.ts`:

| Nimi | Arvo | Käyttö |
| --- | --- | --- |
| `paperi` | `#F4F5F6` | Sivun tausta |
| `lumi` | `#FFFFFF` | Kortit ja vaihtelevat osiot |
| `hiili` | `#14171A` | Otsikot ja leipäteksti |
| `savu` | `#5B6469` | Toissijainen teksti |
| `raja` | `#E1E4E6` | Reunaviivat |
| `puolukka` | `#9E2A46` | Korostusväri (CTA, linkit, ikonit) |

Typografia: **Familjen Grotesk** (otsikot) ja **Inter** (leipäteksti), ladataan
`next/font/google`-paketilla ilman ulkoisia verkkopyyntöjä selaimessa.

## Paikallinen ajaminen

Vaatimukset: **Node.js 20.9 tai uudempi** (Next.js 16:n minimi).
Tarkista versio komennolla `node -v`.

```bash
npm install
npm run dev
```

Avaa selaimessa http://localhost:3000

Next.js 16 käyttää Turbopackia oletuksena sekä kehityksessä että tuotantokäännöksessä,
joten erillisiä lippuja ei tarvita.

Tuotantoversion testaus paikallisesti:

```bash
npm run build
npm run start
```

## Vieminen GitHubiin

```bash
git init
git add .
git commit -m "Legginssit.fi landing page"
git branch -M main
git remote add origin https://github.com/KAYTTAJANIMI/legginssit-fi.git
git push -u origin main
```

Luo repositorio ensin GitHubissa (esim. `legginssit-fi`) ja korvaa
`KAYTTAJANIMI` omalla käyttäjänimelläsi. Älä lisää GitHubin luontivaiheessa
valmista README- tai .gitignore-tiedostoa, jotta push onnistuu suoraan.

## Julkaisu Verceliin

1. Kirjaudu osoitteessa https://vercel.com ja valitse **Add New… → Project**.
2. Valitse **Import Git Repository** ja hae juuri luomasi repositorio.
3. Vercel tunnistaa Next.js-projektin automaattisesti:
   - Framework Preset: **Next.js**
   - Build Command: `next build` (oletus)
   - Output Directory: oletus
   - Install Command: `npm install` (oletus)
4. Ympäristömuuttujia ei tarvita. Varmista, että projektin Node.js-versio on
   asetuksissa **20.x tai uudempi**.
5. Paina **Deploy**. Ensimmäinen julkaisu kestää noin minuutin.

Jatkossa jokainen `git push` `main`-haaraan julkaisee sivuston automaattisesti.

## Verkkotunnuksen legginssit.fi kytkeminen

1. Avaa Vercelissä projekti → **Settings → Domains**.
2. Lisää `legginssit.fi` ja hyväksy myös `www.legginssit.fi`
   (Vercel ehdottaa uudelleenohjausta juuriosoitteeseen).
3. Vercel näyttää tarvittavat tietueet. Lisää ne verkkotunnuksen
   hallintapaneelissa (esim. Louhi, Domainkeskus, Hostingpalvelu):
   - `legginssit.fi` → **A** → `76.76.21.21`
   - `www.legginssit.fi` → **CNAME** → `cname.vercel-dns.com`
   Tarkista arvot aina Vercelin näyttämästä ohjeesta, sillä ne voivat muuttua.
4. Odota DNS-muutosten päivittymistä (yleensä 10–60 minuuttia, enintään 24 tuntia).
5. Kun Vercel merkitsee verkkotunnuksen tilaan **Valid Configuration**,
   HTTPS-varmenne luodaan automaattisesti.

## Sisällön muokkaaminen

- Sähköpostiosoite ja verkkotunnus: `lib/site.ts`
- Sivun tekstit: `components/`-kansion komponentit
- Metatiedot, otsikko ja kuvaus: `app/layout.tsx`
- Tietosuojaselosteen teksti: `app/tietosuojaseloste/page.tsx`

Muista vaihtaa `info@legginssit.fi` oikeaksi osoitteeksi ennen julkaisua.
