import type { Metadata } from "next";
import AgenciesHero from "@/components/agencies-developers/AgenciesHero";
import AgenciesTasksAndHandoff from "@/components/agencies-developers/AgenciesTasksAndHandoff";
import AgenciesCostsSecurityFaq from "@/components/agencies-developers/AgenciesCostsSecurityFaq";

export const metadata: Metadata = {
  title: "Agencies & Developers | Zoiko Domains",
  description:
    "Find, transfer and manage domains for client websites and digital projects. Understand the costs, plan the connection and keep the client in control.",
  alternates: { canonical: "/solutions/agencies-and-developers" },
};

export default function AgenciesDevelopersPage() {
  return (
    <main>
      <AgenciesHero />
      <AgenciesTasksAndHandoff />
      <AgenciesCostsSecurityFaq />
    </main>
  );
}
