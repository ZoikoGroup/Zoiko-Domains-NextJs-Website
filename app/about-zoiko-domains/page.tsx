import type { Metadata } from "next";
import Hero from "@/components/about-zoiko-domains/Hero";
import Mission from "@/components/about-zoiko-domains/Mission";
import Values from "@/components/about-zoiko-domains/Values";
import Ecosystem from "@/components/about-zoiko-domains/Ecosystem";
import Stats from "@/components/home/Stats";
import CtaBanner from "@/components/ui/CtaBanner";

export const metadata: Metadata = {
  title: "About Zoiko Domains",
  description: "Zoiko Domains is a Zoiko Tech Inc. brand helping people and businesses discover, establish, connect and protect their online identity.",
};

export default function AboutPage() {
  return (
    <>
      <Hero />
      <Mission />
      <Values />
      <Stats />
      <Ecosystem />
      <CtaBanner
        title="Ready to find your place online?"
        text="Join the people and businesses building on Zoiko."
        primary={{ label: "Find your domain", href: "/domain-search" }}
        secondary={{ label: "Contact us", href: "/contact" }}
      />
    </>
  );
}
