import About from '@/components/site/About';
import Contact from '@/components/site/Contact';
import Gallery from '@/components/site/Gallery';
import Header from '@/components/site/Header';
import Hero from '@/components/site/Hero';
import Projects from '@/components/site/Projects';
import Services from '@/components/site/Services';
import Testimonials from '@/components/site/Testimonials';
import Ticker from '@/components/site/Ticker';

// The page is a running order. Content lives in lib/content.ts, look and feel in app/globals.css.
// Off the page for now (components kept in components/site): Process, until the client confirms
// its copy, and Store, until there is something to sell.
const Home = () => (
  <>
    <Header />
    <main>
      <Hero />
      <Ticker />
      <About />
      <Services />
      <Projects />
      <Gallery />
      <Testimonials />
    </main>
    <Contact />
  </>
);

export default Home;
