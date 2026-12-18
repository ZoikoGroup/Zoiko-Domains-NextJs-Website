import { permanentRedirect } from "next/navigation";

// Canonical route is /report-abuse (Caddy also 301-redirects /abuse → /report-abuse).
export default function AbuseRedirect() {
  permanentRedirect("/report-abuse");
}
