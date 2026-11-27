import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import Categories from "../components/Categories";
import Jobs from "../components/Jobs";
import Industries from "../components/Industries";
import CTABanners from "../components/CTABanners";
import WhyChoose from "../components/WhyChoose";
import Enquiry from "../components/Enquiry";

export default function Home() {
  return (
    <>
      <Hero />
      <SearchBar />
      <Categories />
      <Jobs />
      <Industries />
      <CTABanners />
      <WhyChoose />
      <Enquiry />
    </>
  );
}
