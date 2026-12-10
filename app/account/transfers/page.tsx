import type { Metadata } from "next";
import TrackTransferHero from "@/components/track-transfer/TrackTransferHero";
import TrackTransferStatusAndHelp from "@/components/track-transfer/TrackTransferStatusAndHelp";

export const metadata: Metadata = {
  title: "Track a Transfer | Zoiko Domains",
  description:
    "Follow your domain transfer and see what needs your attention. Use your transfer reference or sign in to view every transfer in your account.",
  robots: { index: false, follow: false },
};

export default function TrackTransferPage() {
  return (
    <>
      <TrackTransferHero />
      <TrackTransferStatusAndHelp />
    </>
  );
}
