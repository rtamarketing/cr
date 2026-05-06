import Hero from "@/components/site/Hero";
import RecognitionMarquee from "@/components/site/RecognitionMarquee";
import TrustStrip from "@/components/site/TrustStrip";
import DesignBuildDifference from "@/components/site/DesignBuildDifference";
import ServicesPreview from "@/components/site/ServicesPreview";
import WhyUs from "@/components/site/WhyUs";
import FeaturedProject from "@/components/site/FeaturedProject";
import MaterialsPalette from "@/components/site/MaterialsPalette";
import ProcessPreview from "@/components/site/ProcessPreview";
import Testimonials from "@/components/site/Testimonials";
import ServiceArea from "@/components/site/ServiceArea";
import ShowroomInvite from "@/components/site/ShowroomInvite";
import LeadForm from "@/components/site/LeadForm";

export default function HomePage() {
  return (
    <>
      <Hero />
      <RecognitionMarquee />
      <TrustStrip />
      <DesignBuildDifference />
      <ServicesPreview />
      <WhyUs />
      <FeaturedProject />
      <MaterialsPalette />
      <ProcessPreview />
      <Testimonials />
      <ServiceArea />
      <ShowroomInvite />
      <LeadForm />
    </>
  );
}
