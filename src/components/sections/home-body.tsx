import { Approach } from "@/components/sections/approach";
import { FAQ } from "@/components/sections/faq";
import { FinalCTA } from "@/components/sections/final-cta";
import { Pricing } from "@/components/sections/pricing";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";

export function HomeBody() {
  return (
    <>
      <Approach />
      <Services />
      <Projects />
      <Pricing />
      <FAQ />
      <FinalCTA />
    </>
  );
}
