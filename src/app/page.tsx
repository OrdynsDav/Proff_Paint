import About from "@/components/sections/About/About";
import Amenities from "@/components/sections/Amenities/Amenities";
import Hero from "@/components/sections/Hero/Hero";
import HowWeWork from "@/components/sections/HowWeWork/HowWeWork";
import Partners from "@/components/sections/Partners/Partners";

export default function Home() {
  return (
    <div className={"home"}>
      <Hero />
      <About />
      <Amenities />
      <HowWeWork />
      <Partners />
    </div>
  );
}