import FooterLinks from "./FooterLinks";
import FooterBrandCard from "./FooterBrandCard";
import FooterBottom from "./FooterBottom";

export default function Footer() {
  return (
    <footer className="relative bg-[#02222e] text-slate-300">
      <FooterLinks />
      <FooterBrandCard />
      <FooterBottom />
    </footer>
  );
}
