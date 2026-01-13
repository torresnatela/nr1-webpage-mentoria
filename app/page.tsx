import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Content from "@/components/Content";
import Speakers from "@/components/Speakers";
import Authority from "@/components/Authority";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Problem />
      <Content />
      <Speakers />
      <Authority />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  );
}
