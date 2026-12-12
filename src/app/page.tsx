import { HomeCarousel } from "@/components/home/HomeCarousel";
import { HomeAppDownload } from "@/components/home/HomeAppDownload";
import { HomeBenefits } from "@/components/home/HomeBenefits";
import { HomeCardSpotlight } from "@/components/home/HomeCardSpotlight";
import { HomeJourney } from "@/components/home/HomeJourney";
import { HomeStory } from "@/components/home/HomeStory";
import { HomeFaq } from "@/components/home/HomeFaq";
import { CadastroHashRedirect } from "@/components/home/CadastroHashRedirect";
import { brand } from "@/lib/brand";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: `${brand.fullName} — ${brand.slogan}`,
  },
};

export default function HomePage() {
  return (
    <>
      <CadastroHashRedirect />
      <HomeCarousel />
      <HomeStory />
      <HomeBenefits />
      <HomeCardSpotlight />
      <HomeJourney />
      <HomeAppDownload />
      <HomeFaq />
    </>
  );
}
