import CaseStudies from "@/components/sections/CaseStudies";
import Hero from "@/components/sections/Hero";
import Process from "@/components/sections/Process";
import Services from "@/components/sections/Services";
import TechStack from "@/components/sections/TechStack";
import TrustFactor from "@/components/sections/TrustFactor";
import JsonLd from "@/components/common/JsonLd";
import { professionalServiceSchema } from "@/lib/schema";

export const metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
return(
  <>
  <JsonLd data={professionalServiceSchema()} />
  <Hero />
  <Services />
  <CaseStudies />
  <TechStack />
  <TrustFactor />
  <Process />
  </>
)
}
