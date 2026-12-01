import Hero from "../Components/Hero";
import WhatWeDo from "../Components/WhatWeDo";
import HeroBanner from "../Components/HeroBanner";
import PortfolioPreview from "../Components/PortfolioPreview";
import InstagramFeed from "../Components/InstagramFeed";
import ContactSection from "../Components/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <WhatWeDo />
      <HeroBanner />
      <PortfolioPreview />
      <InstagramFeed />
      <ContactSection />
    </>
  );
}
