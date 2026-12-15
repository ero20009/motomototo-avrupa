import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { ListingGrid } from "@/components/ListingGrid";
import { Corporate } from "@/components/Corporate";
import { Footer } from "@/components/Footer";
import { listings } from "@/data/listings";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <ListingGrid listings={listings} />
        <Corporate />
      </main>
      <Footer />
    </>
  );
}
