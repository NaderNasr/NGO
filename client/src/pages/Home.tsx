import { useEffect } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ImpactStats from "@/components/ImpactStats";
import MissionSection from "@/components/MissionSection";
import MoralCodeSection from "@/components/MoralCodeSection";
import ApproachSection from "@/components/ApproachSection";
import StoriesSection from "@/components/StoriesSection";
import DonationSection from "@/components/DonationSection";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    // Scroll to section if there's a hash in the URL
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <div id="impact">
          <ImpactStats />
        </div>
        <MissionSection />
        <MoralCodeSection />
        <div id="approach">
          <ApproachSection />
        </div>
        <div id="stories">
          <StoriesSection />
        </div>
        <div id="donate">
          <DonationSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
