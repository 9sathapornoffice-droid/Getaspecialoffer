import {
  HeroSlider,
  QuickFinder,
  PopularModels,
  MonthlyPromotions,
  MiniCalculator,
  WhyUs,
  SalesTeam,
  DeliveryReviews,
  AfterSalesSection,
  LatestNews,
  BranchMapSection,
} from "@/components/home";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <QuickFinder />
      <PopularModels />
      <MonthlyPromotions />
      <MiniCalculator />
      <WhyUs />
      <SalesTeam />
      <DeliveryReviews />
      <AfterSalesSection />
      <LatestNews />
      <BranchMapSection />
    </>
  );
}
