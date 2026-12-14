import { ViewTransition } from "react";
import PriceHero from "@/components/sections/PriceHero/PriceHero";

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
      </div>
    </ViewTransition>
  );
}
