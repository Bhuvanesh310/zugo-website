
import Hero from "../sections/Hero";
import ClientShowcase from "../sections/ClientShowcase";
import About from "../sections/About";
import ManagingDirector from "../sections/ManagingDirector";
import Services from "../sections/Services";
import Contact from "../sections/Contact";

function Home() {
  return (
    <>
      <main>
        <Hero />
        <ClientShowcase />
        <About />
        <ManagingDirector />
        <Services />
        <Contact />
      </main>
    </>
  );
}

export default Home;
