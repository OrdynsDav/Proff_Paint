import { ViewTransition } from "react";
import PriceHero from "@/components/sections/PriceHero/PriceHero";
import PriceList from "@/components/sections/PriceList/PriceList";
import PriceFactors from "@/components/sections/PriceFactors/PriceFactors";
import Faq from "@/components/sections/Faq/Faq";

export default function Price() {
  return (
    <ViewTransition
      enter={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      exit={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
    >
      <div>
        <PriceHero />
        <PriceList />
        <PriceFactors />
        <Faq />
      </div>
    </ViewTransition>
  );
}
