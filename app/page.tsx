import Categories from "@/components/Categories";
import FeaturedCakes from "@/components/FeaturedCakes";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import OrderForm from "@/components/OrderForm";
import Providers from "@/components/Providers";
import Testimonials from "@/components/Testimonials";
import { getCakes, getCategories } from "@/lib/cakes";

export default function Home() {
  const cakes = getCakes();
  const categories = getCategories();

  return (
    <Providers>
      <Navbar />
      <main>
        <Hero />
        <Categories categories={categories} cakes={cakes} />
        <FeaturedCakes cakes={cakes} categories={categories} />
        <OrderForm cakes={cakes} categories={categories} />
        <Testimonials />
      </main>
      <Footer />
    </Providers>
  );
}
