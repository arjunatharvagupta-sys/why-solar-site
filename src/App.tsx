import Hero from "./components/Hero";
import Statements from "./components/Statements";
import Tradeoffs from "./components/sections/Tradeoffs";
import Footer from "./components/Footer";

export default function App() {
  return (
    <main className="relative">
      <Hero />
      <Statements />
      <Tradeoffs />
      <Footer />
    </main>
  );
}
