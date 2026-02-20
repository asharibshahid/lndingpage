"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar, DemoDialog } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { SocialProof } from "@/components/landing/social-proof";
import { ProblemSolution } from "@/components/landing/problem-solution";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Features } from "@/components/landing/features";
import { DemoSection } from "@/components/landing/demo-section";
import { Pricing } from "@/components/landing/pricing";
import { FAQ } from "@/components/landing/faq";
import { FinalCTA, Footer } from "@/components/landing/footer";
import { FloatingCTA } from "@/components/landing/floating-cta";

export default function Home() {
  const router = useRouter();
  const [demoOpen, setDemoOpen] = useState(false);

  const openDemo = () => router.push('https://zappsolutions.pro/zapps/ps/flexform/vf/96ed6eab67c0fd6b9cc30e47ecdf2799?with_logo=1');

  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero onDemoClick={openDemo} />
      <SocialProof />
      <ProblemSolution />
      <HowItWorks />
      <Features />
      <DemoSection onDemoClick={openDemo} />
      <Pricing onDemoClick={openDemo} />
      <FAQ />
      <FinalCTA onDemoClick={openDemo} />
      <Footer />
      <FloatingCTA onDemoClick={openDemo} />

      {/* Global Demo Dialog */}
      <DemoDialog open={demoOpen} onOpenChange={setDemoOpen} />
    </main>
  );
}
