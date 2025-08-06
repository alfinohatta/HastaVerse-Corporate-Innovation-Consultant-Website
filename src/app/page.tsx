import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import Collections from '@/components/sections/Collections';
import Pricing from '@/components/sections/Pricing';
import Testimonials from '@/components/sections/Testimonials';
import Partners from '@/components/sections/Partners';
import Events from '@/components/sections/Events';
import Faq from '@/components/sections/Faq';
import Careers from '@/components/sections/Careers';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Collections />
      <Pricing />
      <Testimonials />
      <Partners />
      <Events />
      <Faq />
      <Careers />
      <Contact />
    </>
  );
}
