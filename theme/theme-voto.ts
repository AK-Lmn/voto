// theme-voto: Astryx Stone (warm stone and slate, Montserrat headings, Figtree body) with Voto's orange accent.
// docs/design-system.md, Token source. Only the accent is Voto's own; every other token is Stone's.
import { defineTheme } from "@astryxdesign/core/theme";
import { stoneTheme } from "@astryxdesign/theme-stone/built";

export const SEEDS = { ink: "#0F1B2D", accent: "#C93A12", pageTint: "#EEF1F4" } as const;

export const votoTheme = defineTheme({
  name: "voto",
  extends: stoneTheme,
  tokens: {
    "--color-accent": [SEEDS.accent, "#F2704A"],
    "--color-text-accent": [SEEDS.accent, "#F2704A"],
    "--color-on-accent": ["#FFFFFF", "#1A0A04"],
  },
});
