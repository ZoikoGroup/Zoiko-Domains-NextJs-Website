import { permanentRedirect } from "next/navigation";

// Canonical route is /service-status (Caddy also 301-redirects /status → /service-status).
export default function StatusRedirect() {
  permanentRedirect("/service-status");
}
