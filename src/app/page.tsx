
import HeroSection from "@/components/home/HeroSection";
import MarqueeSection from "@/components/home/MarqueeSection";
import AboutPreview from "@/components/home/AboutPreview";
import StatsSection from "@/components/home/StatsSection";
import ServicesPreview from "@/components/home/ServicesPreview";
import PackagesPreview from "@/components/home/PackagesPreview";
import TransformationPreview from "@/components/home/TransformationPreview";
import GalleryPreview from "@/components/home/GalleryPreview";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FAQPreview from "@/components/home/FAQPreview";
import HomeCTA from "@/components/home/HomeCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeSection />
      <AboutPreview />
      <StatsSection />
      <ServicesPreview />
      <PackagesPreview />
      <TransformationPreview />
      <GalleryPreview />
      <TestimonialsSection />
      <FAQPreview />
      <HomeCTA />
    </>
  );
}
