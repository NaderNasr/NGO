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
