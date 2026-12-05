import type { Metadata } from "next";
import DomainWorkspaceDashboard from "@/components/domain-workspace/DomainWorkspaceDashboard";

export const metadata: Metadata = {
  title: "Domain Workspace | Zoiko Domains",
  description:
    "Manage domain registration details, renewals, security controls, DNS, connections, and recent activity.",
};

export default function DomainWorkspacePage() {
  return <DomainWorkspaceDashboard />;
}
