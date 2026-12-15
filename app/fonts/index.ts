import localFont from "next/font/local";

/*
 * Self-hosted fonts (latin, variable weight, SIL Open Font License).
 * Loading them from files keeps `next build` from fetching Google Fonts,
 * which failed on the Jenkins build server. Import fonts from here, not "next/font/google".
 */

export const inter = localFont({ src: "./inter-latin.woff2", weight: "100 900", variable: "--font-inter", display: "swap" });
export const manrope = localFont({ src: "./manrope-latin.woff2", weight: "200 800", variable: "--font-manrope", display: "swap" });
export const mono = localFont({ src: "./jetbrains-mono-latin.woff2", weight: "100 800", variable: "--font-jetbrains", display: "swap" });
export const plusJakartaSans = localFont({ src: "./plus-jakarta-sans-latin.woff2", weight: "200 800", variable: "--font-plus-jakarta", display: "swap" });
export const montserrat = localFont({ src: "./montserrat-latin.woff2", weight: "100 900", variable: "--font-montserrat", display: "swap" });
