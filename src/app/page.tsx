import Hero from "./components/hero";
import Hero1 from "./components/hero1";
import Hero2 from "./components/hero2";
import Hero3 from "./components/hero3";
import Images from "./components/image";

/** Homepage (original section order and design preserved). */
export default function Home() {
  return (
    <main>
      <Hero />
      <Hero1 />
      <Images />
      <div className="ml-[5%] h-[1px] w-[90%] items-center justify-center bg-gray-300"></div>
      <Hero2 />
      <Hero3 />
    </main>
  );
}
