
import { Button } from '@/components/ui/button';
import Scene from '../3d/Scene';

const Hero = () => {
  return (
    <section id="home" className="container">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="flex flex-col items-start space-y-6">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            Transforming Ideas into Impactful Companies
          </h1>
          <p className="max-w-xl text-muted-foreground md:text-xl">
            Hasta Inc. is your dedicated corporate innovation partner. We transform ambitious ideas into scalable, impactful businesses by determining project viability and securing the support you need.
          </p>
          <div className="flex gap-4">
            <Button size="lg" asChild>
                <a href="#services">Explore Services</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
                <a href="#contact">Contact Us</a>
            </Button>
          </div>
        </div>
        <div className="flex items-center justify-center min-h-[500px]">
          <Scene geometryType="icosahedron" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
