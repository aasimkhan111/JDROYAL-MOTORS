import Hero from "@/components/features/home/Hero";
import SearchSection from "@/components/features/home/SearchSection";
import Stats from "@/components/features/home/Stats";
import CarListings from "@/components/features/home/CarListings";
import WhyChooseUs from "@/components/features/home/WhyChooseUs";
import Reviews from "@/components/features/home/Reviews";

export default function Home() {
  return (
    <>
      <Hero />
      <SearchSection />
      <CarListings />
      <Stats />
      <Reviews />
      <WhyChooseUs />
    </>
  );
}
