import { Hero } from "@/components/landing/hero"
import { Stats } from "@/components/landing/stats"
import { Features } from "@/components/landing/features"
import { HowItWorks } from "@/components/landing/how-it-works"
import { WhyPulseGuard } from "@/components/landing/why-pulseguard"
import { HotFeatures } from "@/components/landing/hot-features"
import { CTA } from "@/components/landing/cta"

export default function LandingPage() {
  return (
    <>
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <WhyPulseGuard />
      <HotFeatures />
      <CTA />
    </>
  )
}
