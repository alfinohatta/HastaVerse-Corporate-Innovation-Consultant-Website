
import Scene from '@/components/3d/Scene';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

const About = () => {
  const values = [
    { title: 'Innovation', description: 'We thrive on creativity and ingenuity, constantly pushing boundaries.' },
    { title: 'Integrity', description: 'Our commitment to transparency and ethical practices is unwavering.' },
    { title: 'Impact', description: 'We focus on creating tangible, positive change for our clients and society.' },
  ];

  return (
    <section id="about" className="container">
      <div className="mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            About Hasta Inc.
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            We are the architects of innovation, the partners in your growth.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-semibold mb-2">Our Mission</h3>
              <p className="text-muted-foreground">
                To empower visionary entrepreneurs and established businesses to transform their innovative ideas into globally impactful and scalable companies. We provide the strategic guidance, ecosystem connections, and detailed planning required to turn potential into reality.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-2">Our Vision</h3>
              <p className="text-muted-foreground">
                To be the leading catalyst for corporate innovation, fostering a world where great ideas are never lost due to a lack of support or strategic direction. We envision a future built on sustainable and transformative business ventures.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center min-h-[400px]">
            <Scene geometryType="torus" />
          </div>
        </div>
        <div className="mt-16">
          <h3 className="text-2xl font-semibold text-center mb-8">Our Core Values</h3>
          <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value) => (
              <Card key={value.title} className="text-center">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                       <CheckCircle className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <h4 className="text-xl font-semibold mb-2">{value.title}</h4>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
