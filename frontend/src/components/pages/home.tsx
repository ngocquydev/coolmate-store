import { HeroSlider } from "@/components/section/slider";
import { OutfitInspiration } from "@/components/section/outfit-inspiration";
import { ProductIsland } from "@/components/section/product-island";
import {
  FLASH_SALE_SECTION,
  SPECIAL_DROP_SECTION,
} from "@/components/section/constants/product-island";

export function HomePage() {
  return (
    <div className="flex flex-1 flex-col">
      <HeroSlider />
      <OutfitInspiration />
      <ProductIsland config={FLASH_SALE_SECTION} />
      <ProductIsland config={SPECIAL_DROP_SECTION} />
    </div>
  );
}
