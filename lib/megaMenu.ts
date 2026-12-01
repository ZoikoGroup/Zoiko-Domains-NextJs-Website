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

export type MegaFeature = { eyebrow: string; text: string; cta: { label: string; href: string } };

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
          { label: "Domain Search", href: "/domain-search", icon: Search, description: "Check if your name is available" },
          { label: "All Extensions", href: "/all-extensions", icon: LayoutGrid, description: "Browse supported endings" },
          { label: "Domain Pricing", href: "/pricing", icon: Tag, description: "Registration, renewal and transfer" },
        ],
      },
      {
        title: "Manage your domains",
        items: [
          { label: "My Domains", href: "/my-domains", icon: Folder, description: "Sign in to manage your names" },
          { label: "Renew a Domain", href: "/renew-a-domain", icon: RefreshCw, description: "Keep your name active" },
          { label: "Domain Name Ideas", href: "/domain-name-ideas", icon: Lightbulb, description: "Suggestions from your keywords" },
        ],
      },
      {
        title: "Advanced tools",
        items: [
          { label: "Bulk Domain Search", href: "/bulk-domain-search", icon: Layers, description: "Check many names at once" },
          { label: "Domain Lookup", href: "/domain-lookup", icon: FileText, description: "Public registration details" },
          { label: "Premium Domains", href: "/premium-domains", icon: Star, description: "Names priced by the registry" },
        ],
      },
    ],
    feature: {
      eyebrow: "New to domains?",
      text: "Learn how registration works, from search to renewal.",
      cta: { label: "Read the guide", href: "/domain-guides" },
    },
  },
  {
    label: "Transfers",
    tagline: "Bring your domain with you.",
    overview: { label: "Transfers overview", href: "/transfers" },
    columns: [
      {
        title: "Move a domain",
        items: [
          { label: "Transfer a Domain", href: "/transfer-a-domain", icon: ArrowLeftRight, description: "Check eligibility before you start" },
          { label: "Transfer Guide", href: "/transfer-guide", icon: BookOpen, description: "Step-by-step, by extension" },
        ],
      },
      {
        title: "Manage your transfer",
        items: [
          { label: "Track a Transfer", href: "/track-a-transfer", icon: MapPin, description: "See status and next steps" },
          { label: "Transfer Pricing", href: "/transfer-pricing", icon: Tag, description: "Costs before you commit" },
          { label: "Transfer FAQs", href: "/transfer-faqs", icon: CircleHelp, description: "Answers to common questions" },
        ],
      },
    ],
    feature: {
      eyebrow: "Moving a live website?",
      text: "A registrar transfer doesn’t change your nameservers unless you choose to.",
      cta: { label: "Protect your email and website", href: "/transfer-guide" },
    },
  },
  {
    label: "DNS & Security",
    tagline: "Stay in control.",
    overview: { label: "DNS & Security overview", href: "/dns-and-security" },
    columns: [
      {
        title: "DNS",
        items: [
          { label: "DNS Management", href: "/dns-management", icon: Server, description: "Records and settings, explained" },
          { label: "Nameservers", href: "/nameservers", icon: Network, description: "How delegation works" },
          { label: "DNSSEC", href: "/dnssec", icon: KeyRound, description: "Authenticate your DNS data" },
        ],
      },
      {
        title: "Protection",
        items: [
          { label: "Domain Security", href: "/domain-security", icon: ShieldCheck, description: "Locks and controlled changes" },
          { label: "Domain Privacy", href: "/domain-privacy", icon: EyeOff, description: "Eligibility varies by extension" },
          { label: "Account Security", href: "/account-security", icon: Lock, description: "Protect your sign-in" },
        ],
      },
    ],
    feature: {
      eyebrow: "Good to know",
      text: "Available protections depend on the extension and provider.",
      cta: { label: "Compare protection options", href: "/domain-security" },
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
          { label: "Start a Business", href: "/start-a-business", icon: Rocket, description: "Claim your name first" },
          { label: "Creators & Professionals", href: "/creators-and-professionals", icon: PenLine, description: "Portfolios and practices" },
          { label: "Agencies & Developers", href: "/agencies-and-developers", icon: Code2, description: "Domains across projects" },
        ],
      },
      {
        title: "Connect your domain",
        items: [
          { label: "Business Email", href: "/business-email", icon: Mail, description: "With Zoiko Mail · optional" },
          { label: "Website & Hosting", href: "/website-and-hosting", icon: Cloud, description: "With Zoiko Cloud · optional" },
        ],
      },
      {
        title: "Business scale",
        items: [{ label: "Enterprise", href: "/enterprise", icon: Landmark, description: "Portfolios and continuity" }],
      },
    ],
  },
  {
    label: "Resources",
    tagline: "Find answers and get help.",
    overview: { label: "All resources", href: "/resources" },
    columns: [
      {
        title: "Learn",
        items: [
          { label: "Domain Guides", href: "/domain-guides", icon: Book, description: "Reviewed, plain-language guides" },
          { label: "Domain FAQs", href: "/domain-faqs", icon: MessageSquareText, description: "Quick answers" },
          { label: "Glossary", href: "/glossary", icon: BookText, description: "Terms, defined" },
        ],
      },
      {
        title: "Get help",
        items: [
          { label: "Help Center", href: "/help-center", icon: CircleHelp, description: "Search support articles" },
          { label: "Contact Support", href: "/contact-support", icon: MessageCircle, description: "Reach our team" },
          { label: "Report Abuse", href: "/report-abuse", icon: Flag, description: "Report misuse of a domain" },
          { label: "Service Status", href: "/service-status", icon: Activity, description: "Live status by service" },
        ],
      },
    ],
  },
  { label: "Pricing", href: "/pricing" },
];
