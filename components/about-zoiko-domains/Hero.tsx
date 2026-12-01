import PageHero from "@/components/ui/PageHero";

export default function Hero() {
  return (
    <PageHero
      eyebrow="About Zoiko Domains"
      crumbs={[{ label: "About Zoiko Domains" }]}
      title={
        <>
          Helping everyone claim their <span className="text-gradient">place online</span>
        </>
      }
      description="Zoiko Domains is a Zoiko Tech Inc. brand. We make it simple, secure and fair for people and businesses to discover, establish, connect and protect their online identity."
    />
  );
}
