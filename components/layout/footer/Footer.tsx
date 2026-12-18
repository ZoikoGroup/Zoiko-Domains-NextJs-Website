import FooterIntro from "./FooterIntro";
import FooterLinks from "./FooterLinks";
import FooterFeatures from "./FooterFeatures";
import FooterInfo from "./FooterInfo";
import FooterBottom from "./FooterBottom";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-[#06202f] via-[#04212b] to-[#052a2c] text-slate-300">
      <div className="footer-container pt-12 pb-10">
        {/* Brand row (3 columns), then the link groups full width (6 columns). */}
        <div className="border-b border-white/15 pb-10">
          <FooterIntro />
        </div>
        <div className="pt-10">
          <FooterLinks />
        </div>
      </div>

      <div className="footer-container space-y-8 pb-8">
        <FooterFeatures />
        <FooterInfo />
      </div>

      <FooterBottom />
    </footer>
  );
}
