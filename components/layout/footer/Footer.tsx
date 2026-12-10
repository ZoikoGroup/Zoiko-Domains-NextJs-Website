import FooterIntro from "./FooterIntro";
import FooterLinks from "./FooterLinks";
import FooterFeatures from "./FooterFeatures";
import FooterInfo from "./FooterInfo";
import FooterBottom from "./FooterBottom";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-[#06202f] via-[#04212b] to-[#052a2c] text-slate-300">
      <div className="footer-container grid gap-10 pt-12 pb-10 lg:grid-cols-[335px_1fr] lg:gap-0">
        <div className="lg:border-r lg:border-white/15 lg:pr-5">
          <FooterIntro />
        </div>
        <div className="lg:pl-5">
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
