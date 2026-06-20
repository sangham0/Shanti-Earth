import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/sections/HeroSection";
import InvitationSection from "@/components/sections/InvitationSection";
import DaySection from "@/components/sections/DaySection";
import PracticeSection from "@/components/sections/PracticeSection";
import TerrainSection from "@/components/sections/TerrainSection";
import LearningSection from "@/components/sections/LearningSection";
import WorkSection from "@/components/sections/WorkSection";
import StaySection from "@/components/sections/StaySection";
import HostsSection from "@/components/sections/HostsSection";
import HealingSection from "@/components/sections/HealingSection";
import FitForSection from "@/components/sections/FitForSection";
import PracticalSection from "@/components/sections/PracticalSection";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <InvitationSection />
        <DaySection />
        <PracticeSection />
        <TerrainSection />
        <LearningSection />
        <WorkSection />
        <StaySection />
        <HostsSection />
        <HealingSection />
        <FitForSection />
        <PracticalSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
