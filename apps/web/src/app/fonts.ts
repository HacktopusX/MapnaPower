import localFont from "next/font/local";
import { Inter, Montserrat } from "next/font/google";

export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-inter",
  display: "swap",
});

export const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-montserrat",
  display: "swap",
});

/** Persian body — bundled locally via @fontsource/vazirmatn */
export const vazirmatn = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/vazirmatn/files/vazirmatn-arabic-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/vazirmatn/files/vazirmatn-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/vazirmatn/files/vazirmatn-arabic-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/vazirmatn/files/vazirmatn-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/vazirmatn/files/vazirmatn-arabic-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/vazirmatn/files/vazirmatn-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/vazirmatn/files/vazirmatn-arabic-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/vazirmatn/files/vazirmatn-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-vazirmatn",
  display: "swap",
});

/** Persian headings — bundled locally via @fontsource/estedad */
export const estedad = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/estedad/files/estedad-arabic-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/estedad/files/estedad-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/estedad/files/estedad-arabic-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/estedad/files/estedad-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/estedad/files/estedad-arabic-800-normal.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/estedad/files/estedad-latin-800-normal.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-estedad",
  display: "swap",
});

export const fontVariables = `${inter.variable} ${montserrat.variable} ${vazirmatn.variable} ${estedad.variable}`;
