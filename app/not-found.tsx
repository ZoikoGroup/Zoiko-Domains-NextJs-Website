import Link from "next/link";
import PageHero from "@/components/ui/PageHero";

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="404"
        title={
          <>
            This domain is <span className="text-gradient">unclaimed</span>
          </>
        }
        description="The page you're looking for doesn't exist or has moved."
      >
        <Link href="/" className="inline-flex rounded-xl bg-brand-400 px-7 py-3.5 font-semibold text-ink-900 transition hover:bg-brand-300">
          Back to home
        </Link>
      </PageHero>
      <div className="h-16 bg-white" />
    </>
  );
}
