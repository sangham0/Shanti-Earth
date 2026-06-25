import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/sections/HeroSection";
import OpeningSection from "@/components/sections/OpeningSection";
import InvitationSection from "@/components/sections/InvitationSection";
import StorySection from "@/components/sections/StorySection";
import TerrainSection from "@/components/sections/TerrainSection";
import Interlude from "@/components/Interlude";
import EcosystemSection from "@/components/sections/EcosystemSection";
import ColourSection from "@/components/sections/ColourSection";
import DaySection from "@/components/sections/DaySection";
import PracticeSection from "@/components/sections/PracticeSection";
import LearningSection from "@/components/sections/LearningSection";
import FoodSection from "@/components/sections/FoodSection";
import HostsSection from "@/components/sections/HostsSection";
import StaySection from "@/components/sections/StaySection";
import WorkSection from "@/components/sections/WorkSection";
import HealingSection from "@/components/sections/HealingSection";
import FitForSection from "@/components/sections/FitForSection";
import PracticalSection from "@/components/sections/PracticalSection";
import PricingSection from "@/components/sections/PricingSection";
import BrochureBand from "@/components/BrochureBand";
import CTASection from "@/components/sections/CTASection";
import EnquireCTA from "@/components/EnquireCTA";
import Footer from "@/components/Footer";
import { LightboxProvider } from "@/components/Lightbox";

export default function Home() {
  return (
    <LightboxProvider>
      <SiteHeader />
      <main>
        {/* Arrival */}
        <HeroSection />
        <OpeningSection />
        <InvitationSection />
        <StorySection />

        <EnquireCTA
          title="You don't need to know everything yet."
          body="If a month in the hills is starting to sound like something you need, that is enough to begin a conversation."
        />

        {/* The place */}
        <TerrainSection />
        <Interlude
          image="/images/land-clouds-valley.jpg"
          eyebrow="The Western Ghats"
          quote="Some mornings the cloud rises out of the plains and fills the whole valley, and for an hour the hills become islands."
          objectPosition="center"
        />
        <EcosystemSection />
        <ColourSection />

        <EnquireCTA
          title="Some places are better felt than described."
          body="Tell us your rough dates and we will tell you, honestly, what to expect."
          label="Start a conversation"
        />

        {/* The days */}
        <DaySection />
        <PracticeSection />
        <LearningSection />
        <FoodSection />

        <EnquireCTA
          title="This is roughly the shape of a day here."
          body="Mornings of practice, long afternoons on the land, meals at the communal table, and a great deal of nature."
        />

        {/* The people & staying */}
        <HostsSection />
        <StaySection />
        <WorkSection />

        <EnquireCTA
          variant="band"
          image="/images/hero-golden-hour-mountains.jpg"
          eyebrow="No hurry"
          title="Stay long enough to lose the hurry."
          body="Two weeks is a beginning. A month or more lets the rhythm do its quiet work."
          label="Enquire about a stay"
        />

        {/* Trust & objections */}
        <HealingSection />
        <FitForSection />
        <PracticalSection />
        <PricingSection />

        {/* Take it with you */}
        <BrochureBand />

        {/* Enquire */}
        <CTASection />
      </main>
      <Footer />
    </LightboxProvider>
  );
}
