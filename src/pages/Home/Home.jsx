import Categories from "./../../Components/Categories/Categories";
import Products from "./../../Components/Products/Products";
import Hero from "./../../Components/Hero";
import EthicalFrameworkSection from "./../../Components/EthicalFrameworkSection";
import NewsletterSection from "./../../Components/NewsletterSection";
import { useAuthStore } from "./../../Store/useAuthStore";
import { Alert } from "@mui/material";
import Brands from "./../../Components/Brands/Brands";
import Reveal from "./../../Components/Reveal";

export default function Home() {
  const token = useAuthStore((state) => state.token);

  return (
    <div className="overflow-x-clip">
      {token && <Alert severity="success">Welcome Back !</Alert>}

      <Reveal direction="zoom">
        <Hero />
      </Reveal>

      <Reveal>
        <Brands />
      </Reveal>

      <Reveal direction="left">
        <Categories />
      </Reveal>

      <Reveal>
        <Products />
      </Reveal>

      <Reveal direction="right">
        <EthicalFrameworkSection />
      </Reveal>

      <Reveal direction="zoom">
        <NewsletterSection />
      </Reveal>
    </div>
  );
}