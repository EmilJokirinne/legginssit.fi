import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Vaalea, viileä pohjoismainen paletti + yksi vahva korostusväri.
        paperi: "#F4F5F6", // taustaväri
        lumi: "#FFFFFF", // kortit ja pinnat
        hiili: "#14171A", // leipäteksti ja otsikot
        savu: "#5B6469", // toissijainen teksti
        raja: "#E1E4E6", // reunaviivat
        puolukka: "#9E2A46", // korostusväri
        "puolukka-tumma": "#7C1F36", // korostusvärin hover-sävy
        "puolukka-vaalea": "#F7EAEE", // korostusvärin vaalea tausta
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        sisalto: "72rem",
      },
      borderRadius: {
        kortti: "1rem",
      },
      boxShadow: {
        pehmea: "0 1px 2px rgba(20, 23, 26, 0.04), 0 12px 32px -20px rgba(20, 23, 26, 0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
