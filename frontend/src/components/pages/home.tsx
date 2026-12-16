import { HeroSlider } from "@/components/section/slider";
import { OutfitInspiration } from "@/components/section/outfit-inspiration";
import { ProductIsland } from "@/components/section/product-island";
import { GenderTiles } from "@/components/section/gender-tiles";
import { FeaturedCollections } from "@/components/section/featured-collections";
import {
  BEST_SELLER_SECTION,
  FLASH_SALE_SECTION,
  NEW_ARRIVALS_SECTION,
  SPECIAL_DROP_SECTION,
} from "@/components/section/constants/product-island";

export function HomePage() {
  return (
    <div className="flex flex-1 flex-col">
      <HeroSlider />
      <OutfitInspiration />
      <ProductIsland config={FLASH_SALE_SECTION} />
      <ProductIsland config={SPECIAL_DROP_SECTION} />
      <ProductIsland config={NEW_ARRIVALS_SECTION} />
      <GenderTiles />
      <ProductIsland config={BEST_SELLER_SECTION} />
      <FeaturedCollections />
    </div>
  );
}
