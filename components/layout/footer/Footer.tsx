import FooterHero from "./FooterHero";
import FooterLinks from "./FooterLinks";
import FooterBrandCard from "./FooterBrandCard";
import FooterBottom from "./FooterBottom";

export default function Footer() {
  return (
    <footer className="relative bg-ink-900 text-slate-300">
      <FooterHero />
      <FooterLinks />
      <FooterBrandCard />
      <FooterBottom />
    </footer>
  );
}
