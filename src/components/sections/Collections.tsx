
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Image from 'next/image';

const Collections = () => {
    const projects = [
        {
            title: "ChronoLeap VR",
            description: "An immersive VR platform that transports users to pivotal moments in history, offering a revolutionary approach to education and entertainment.",
            image: "https://placehold.co/600x400.png",
            aiHint: "virtual reality"
        },
        {
            title: "Helios Grid",
            description: "A decentralized energy grid that allows peer-to-peer energy trading, empowering communities to generate and share their own renewable energy.",
            image: "https://placehold.co/600x400.png",
            aiHint: "solar panels"
        },
        {
            title: "Myco-Construct",
            description: "A revolutionary building material made from mycelium, offering a sustainable and biodegradable alternative to traditional construction materials.",
            image: "https://placehold.co/600x400.png",
            aiHint: "sustainable architecture"
        },
        {
            title: "Aqua-Yield",
            description: "A precision aquaponics system that increases crop yields by 300% while using 90% less water than traditional farming methods.",
            image: "https://placehold.co/600x400.png",
            aiHint: "vertical farming"
        },
        {
            title: "Aether-Link",
            description: "A global satellite internet service providing high-speed connectivity to the most remote and underserved regions of the world.",
            image: "https://placehold.co/600x400.png",
            aiHint: "satellite communication"
        }
    ];

  return (
    <section id="collections" className="bg-card">
        <div className="container">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Our Collections
                </h2>
                <p className="mt-4 mx-auto max-w-2xl text-muted-foreground md:text-xl">
                    A showcase of ventures we've helped build and scale. Each project represents a leap forward in its respective industry.
                </p>
            </div>
            <Carousel
                opts={{
                    align: "start",
                }}
                className="w-full max-w-6xl mx-auto"
            >
                <CarouselContent>
                    {projects.map((project, index) => (
                        <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                            <div className="p-1">
                                <Card className="overflow-hidden">
                                    <CardContent className="flex flex-col items-center justify-center p-0">
                                        <Image
                                          src={project.image}
                                          alt={project.title}
                                          width={600}
                                          height={400}
                                          className="object-cover w-full h-48"
                                          data-ai-hint={project.aiHint}
                                        />
                                        <div className="p-6 text-left w-full">
                                            <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                                            <p className="text-muted-foreground">{project.description}</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </div>
    </section>
  );
};

export default Collections;
