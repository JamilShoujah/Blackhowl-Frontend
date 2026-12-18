import About from '@/components/site/About';
import Contact from '@/components/site/Contact';
import Header from '@/components/site/Header';
import Hero from '@/components/site/Hero';
import Motion from '@/components/site/Motion';
import Projects from '@/components/site/Projects';
import Services from '@/components/site/Services';
import Testimonials from '@/components/site/Testimonials';
import Ticker from '@/components/site/Ticker';

// The page is a running order. Content lives in lib/content.ts, look and feel in app/globals.css,
// motion in app/motion (the moves) and components/site/Motion.tsx (the one script that sets them off).
// Off the page for now (components kept in components/site): Process, until the client confirms
// its copy, Store, until there is something to sell, and Gallery, removed at the client's request.
const Home = () => (
  <>
    <Header />
    <main>
      <Hero />
      <Ticker />
      <About />
      <Services />
      <Projects />
      <Testimonials />
    </main>
    <Contact />
    <Motion />
  </>
);

export default Home;
