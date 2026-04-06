/* Home Page (Index)
  Enhanced landing page with welcome context, impact stats, and newsletter capture.
*/

import Layout from "@/components/Layout";
import HeroSlider from "@/components/HeroSlider";
import MissionSection from "@/components/MissionSection";
import FeatureCards from "@/components/FeatureCards";
import DonationCTA from "@/components/DonationCTA";
import { Button } from "@/components/ui/button";
import { Mail, Globe, Users, HeartHandshake } from "lucide-react";

const Index = () => {
  return (
    <Layout>
      {/* Hero Slider Section - Full width visual impact */}
      <HeroSlider />

      {/* Welcome / Introduction - Grounds the user context */}
      <section className="py-11 md:py-20 bg-background text-center">
        <div className="container max-w-3xl mx-auto px-4">
          <span className="text-primary font-bold tracking-wider text-xs md:text-sm uppercase mb-3 block">
            Welcome to the Directorate
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
            Promoting Justice, Peace, and Integral Human Development
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            "We stand as a beacon of hope, working tirelessly to foster
            governance, social justice, and peace across our nation through the
            light of the Gospel and Catholic Social Teachings."
          </p>
        </div>
      </section>

      {/* Mission Section (Existing) */}
      <MissionSection />

      {/* IMPACT STATS - Adds credibility and scale */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
            <div className="space-y-2">
              <div className="flex justify-center mb-2 text-primary-foreground/80">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-4xl md:text-5xl font-bold">16</h3>
              <p className="text-primary-foreground/80 font-medium text-sm uppercase tracking-wide">
                Regions Served
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex justify-center mb-2 text-primary-foreground/80">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="text-4xl md:text-5xl font-bold">50+</h3>
              <p className="text-primary-foreground/80 font-medium text-sm uppercase tracking-wide">
                Active Projects
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex justify-center mb-2 text-primary-foreground/80">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-4xl md:text-5xl font-bold">20k+</h3>
              <p className="text-primary-foreground/80 font-medium text-sm uppercase tracking-wide">
                Lives Impacted
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex justify-center mb-2 text-primary-foreground/80">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-4xl md:text-5xl font-bold">100%</h3>
              <p className="text-primary-foreground/80 font-medium text-sm uppercase tracking-wide">
                Commitment
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards (News, Events, etc.) */}
      <div className="py-12 md:py-16 bg-gray-50/50">
        <FeatureCards />
      </div>

      {/* NEWSLETTER SECTION - Engagement */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container max-w-5xl px-4">
          <div className="bg-secondary/30 border border-border rounded-3xl p-8 md:p-12 text-center shadow-sm">
            <div className="w-14 h-14 bg-background rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
              <Mail className="w-7 h-7 text-primary" />
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4 text-foreground">
              Stay Updated with Our Work
            </h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              Subscribe to our newsletter to receive the latest updates on our
              peace initiatives, project reports, and upcoming events directly
              to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex h-11 w-full rounded-md border border-input bg-background px-4 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Subscribe
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>

      {/* Donation Call-to-Action */}
      <DonationCTA />
    </Layout>
  );
};

export default Index;
