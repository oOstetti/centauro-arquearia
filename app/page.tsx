import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Sobre from "./components/Sobre";
import Treinos from "./components/Treinos";
import Galeria from "./components/Galeria";
import Contato from "./components/Contato";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Sobre />
      <Treinos />
      <Galeria />
      <Contato />
      <Footer />
    </main>
  );
}
