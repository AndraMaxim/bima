import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Team from "@/components/Team";
import Support from "@/components/Support";
import Contact from "@/components/Contact";
import PresentationVideo from "@/components/PresentationVideo";

export default function HomePage() {
  return (
    <div className="page">
      <Header />

      <main id="main" aria-label="Conținut principal">
        <Hero />
        <About />
        <PresentationVideo />
        <Team />
        <Projects />
        <Contact />
        <Support />
      </main>

      <footer className="footer">
        <div className="container footerInner">
          <p>
            © {new Date().getFullYear()} Asociația BIMA. Toate drepturile
            rezervate.
          </p>
        </div>
      </footer>
    </div>
  );
}
