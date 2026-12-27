import localFont from "next/font/local";

// Bundled IBM Plex Latin WOFF2 under SIL OFL. Sans is the common family for
// headings and body; mono is the supporting font for labels/code/tabular data.
export const plexSans = localFont({
  src: "./fonts/plex-sans.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-plex-sans",
  fallback: ["system-ui", "sans-serif"],
});
export const plexMono = localFont({
  src: [
    { path: "./fonts/plex-mono-400.woff2", weight: "400" },
    { path: "./fonts/plex-mono-500.woff2", weight: "500" },
  ],
  display: "swap",
  variable: "--font-plex-mono",
  fallback: ["ui-monospace", "monospace"],
});
