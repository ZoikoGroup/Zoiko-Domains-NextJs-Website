import type { Metadata } from "next";
import StartBusinessHero from "@/components/start-a-business/StartBusinessHero";
import StartBusinessFoundations from "@/components/start-a-business/StartBusinessFoundations";
import StartBusinessLaunchFaq from "@/components/start-a-business/StartBusinessLaunchFaq";

export const metadata: Metadata = {
  title: "Start a Business | Zoiko Domains",
  description:
    "Find the domain name for your business. Choose a name, understand the costs and connect it to the services you need, when you are ready.",
  alternates: { canonical: "/solutions/small-businesses" },
};

export default function StartABusinessPage() {
  return (
    <main>
      <StartBusinessHero />
      <StartBusinessFoundations />
      <StartBusinessLaunchFaq />
    </main>
  );
}
