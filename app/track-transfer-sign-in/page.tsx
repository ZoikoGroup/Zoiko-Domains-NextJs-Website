import type { Metadata } from "next";
import TrackTransferHero from "@/components/track-transfer/TrackTransferHero";
import TrackTransferStatusAndHelp from "@/components/track-transfer/TrackTransferStatusAndHelp";

export const metadata: Metadata = {
  title: "Track a Transfer — Sign in | Zoiko Domains",
  description:
    "Sign in to see every domain transfer in your account and take the next step when one is needed.",
};

export default function TrackTransferSignInPage() {
  return (
    <>
      <TrackTransferHero initialTab="signin" />
      <TrackTransferStatusAndHelp />
    </>
  );
}
