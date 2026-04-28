import { getFeaturedProducts } from "@/lib/api";
import { HomePageClient } from "@/components/HomePageClient";

export default async function HomePage() {
  const featured = await getFeaturedProducts();
  return <HomePageClient products={featured} />;
}
