import type { LucideIcon } from "lucide-react";
import {
  Search,
  LayoutGrid,
  Tag,
  Folder,
  RefreshCw,
  Lightbulb,
  Layers,
  FileText,
  Star,
  ArrowLeftRight,
  BookOpen,
  MapPin,
  CircleHelp,
  Server,
  Network,
  KeyRound,
  ShieldCheck,
  EyeOff,
  Lock,
  Rocket,
  PenLine,
  Code2,
  Mail,
  Cloud,
  Landmark,
  Book,
  MessageSquareText,
  BookText,
  MessageCircle,
  Flag,
  Activity,
} from "lucide-react";

export type MegaItem = { label: string; href: string; description: string; icon: LucideIcon };

export type MegaFeature = {
  eyebrow: string;
  text: string;
  cta: { label: string; href: string };
  /** Background photo for the feature card (served from /public). */
  image: string;
};

export type MainNavItem =
  | { label: string; href: string }
  | {
      label: string;
      tagline: string;
      overview: { label: string; href: string };
      columns: { title: string; items: MegaItem[] }[];
      feature?: MegaFeature;
    };

export const mainNav: MainNavItem[] = [
  {
    label: "Domains",
    tagline: "Find a name. Make it yours.",
    overview: { label: "Domains overview", href: "/domains" },
    columns: [
      {
        title: "Find a domain",
        items: [
          { label: "Domain Search", href: "/domains/search", icon: Search, description: "Check if your name is available" },
          { label: "All Extensions", href: "/domains/extensions", icon: LayoutGrid, description: "Browse supported endings" },
          { label: "Domain Pricing", href: "/domains/pricing", icon: Tag, description: "Registration, renewal and transfer" },
        ],
      },
      {
        title: "Manage your domains",
        items: [
          { label: "My Domains", href: "https://app.zoikodomains.com/login", icon: Folder, description: "Sign in to manage your names" },
          { label: "Renew a Domain", href: "/domains/renew", icon: RefreshCw, description: "Keep your name active" },
          { label: "Domain Name Ideas", href: "/domains/search", icon: Lightbulb, description: "Suggestions from your keywords" },
        ],
      },
      {
        title: "Advanced tools",
        items: [
          { label: "Bulk Domain Search", href: "/domains/bulk-search", icon: Layers, description: "Check many names at once" },
          { label: "Domain Lookup", href: "/domains/lookup", icon: FileText, description: "Public registration details" },
          { label: "Premium Domains", href: "/domains/extensions", icon: Star, description: "Names priced by the registry" },
        ],
      },
    ],
    feature: {
      eyebrow: "New to domains?",
      text: "Learn how registration works, from search to renewal.",
      cta: { label: "Read the guide", href: "/resources/guides" },
      image: "/dropdowns/domains-server-room.png",
    },
  },
  {
    label: "Transfers",
    tagline: "Bring your domain with you.",
    overview: { label: "Transfers overview", href: "/domains/transfer" },
    columns: [
      {
        title: "Move a domain",
        items: [
          { label: "Transfer a Domain", href: "/domains/transfer", icon: ArrowLeftRight, description: "Check eligibility before you start" },
          { label: "Transfer Guide", href: "/resources/guides/domain-transfer", icon: BookOpen, description: "Step-by-step, by extension" },
        ],
      },
      {
        title: "Manage your transfer",
        items: [
          { label: "Track a Transfer", href: "https://app.zoikodomains.com/login", icon: MapPin, description: "See status and next steps" },
          { label: "Transfer Pricing", href: "/domains/pricing", icon: Tag, description: "Costs before you commit" },
          { label: "Transfer FAQs", href: "/help/categories/transfers", icon: CircleHelp, description: "Answers to common questions" },
        ],
      },
    ],
    feature: {
      eyebrow: "Moving a live website?",
      text: "Register and bring your domain with you.",
      cta: { label: "Sign up now", href: "/register" },
      image: "/dropdowns/transfers-designer-desk.png",
    },
  },
  {
    label: "DNS & Security",
    tagline: "Stay in control.",
    overview: { label: "DNS & Security overview", href: "/dns" },
    columns: [
      {
        title: "DNS",
        items: [
          { label: "DNS Management", href: "/dns", icon: Server, description: "Records and settings, explained" },
          { label: "Nameservers", href: "/dns/nameservers", icon: Network, description: "How delegation works" },
          { label: "DNSSEC", href: "/dns/dnssec", icon: KeyRound, description: "Authenticate your DNS data" },
        ],
      },
      {
        title: "Protection",
        items: [
          { label: "Domain Security", href: "/security", icon: ShieldCheck, description: "Locks and controlled changes" },
          { label: "Domain Privacy", href: "/security/domain-privacy", icon: EyeOff, description: "Eligibility varies by extension" },
          { label: "Account Security", href: "/security/account-protection", icon: Lock, description: "Protect your sign-in" },
        ],
      },
    ],
    feature: {
      eyebrow: "Good to know",
      text: "Available protections depend on the extension and provider.",
      cta: { label: "View protection options", href: "/security" },
      image: "/dropdowns/dns-security-globe-lock.png",
    },
  },
  {
    label: "Solutions",
    tagline: "Build what comes next.",
    overview: { label: "Solutions overview", href: "/solutions" },
    columns: [
      {
        title: "By need",
        items: [
          { label: "Start a Business", href: "/solutions/small-businesses", icon: Rocket, description: "Claim your name first" },
          { label: "Creators & Professionals", href: "/solutions/individuals-and-creators", icon: PenLine, description: "Portfolios and practices" },
          { label: "Agencies & Developers", href: "/solutions/agencies-and-developers", icon: Code2, description: "Domains across projects" },
        ],
      },
      {
        title: "Connect your domain",
        items: [
          { label: "Business Email", href: "/ecosystem/zoiko-mail", icon: Mail, description: "With Zoiko Mail · optional" },
          { label: "Website & Hosting", href: "/ecosystem/zoiko-cloud", icon: Cloud, description: "With Zoiko Cloud · optional" },
        ],
      },
      {
        title: "Business scale",
        items: [{ label: "Enterprise", href: "/solutions/organizations", icon: Landmark, description: "Portfolios and continuity" }],
      },
    ],
    feature: {
      eyebrow: "New to domains?",
      text: "Get solutions for all your business needs.",
      cta: { label: "Read the guide", href: "/resources/guides" },
      image: "/dropdowns/solutions-business-laptop.png",
    },
  },
  {
    label: "Resources",
    tagline: "Find answers and get help.",
    overview: { label: "All resources", href: "/resources" },
    columns: [
      {
        title: "Learn",
        items: [
          { label: "Domain Guides", href: "/resources/guides", icon: Book, description: "Reviewed, plain-language guides" },
          { label: "Domain FAQs", href: "/help/categories/domains", icon: MessageSquareText, description: "Quick answers" },
          { label: "Glossary", href: "/resources/glossary", icon: BookText, description: "Terms, defined" },
        ],
      },
      {
        title: "Get help",
        items: [
          { label: "Help Center", href: "/help", icon: CircleHelp, description: "Search support articles" },
          { label: "Contact Support", href: "/contact", icon: MessageCircle, description: "Reach our team" },
          { label: "Report Abuse", href: "/report-abuse", icon: Flag, description: "Report misuse of a domain" },
          { label: "Service Status", href: "/service-status", icon: Activity, description: "Live status by service" },
        ],
      },
    ],
    feature: {
      eyebrow: "Need assistance?",
      text: "Find answers and get help for all your hurdles.",
      cta: { label: "Contact Support", href: "/contact" },
      image: "/dropdowns/resources-help-desk.png",
    },
  },
  { label: "Pricing", href: "/domains/pricing" },
];
