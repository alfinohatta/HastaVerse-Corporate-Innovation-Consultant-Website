
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const Testimonials = () => {
    const testimonialList = [
        {
            name: "Javier Rodriguez",
            title: "Founder & CEO, Neuro-Innovate",
            quote: "Working with Hasta Inc. completely transformed our approach to innovation. Their team provided deep market insights and strategic guidance that were crucial in securing our Series A funding. Their 3D visualizations brought our neural interface concept to life for investors.",
            avatar: "JR",
            image: "https://placehold.co/100x100.png"
        },
        {
            name: "Aisha Khan",
            title: "Chief Sustainability Officer, TerraForm",
            quote: "Hasta's expertise in sustainable technology is unmatched. They helped us develop and prototype a biodegradable polymer that is now set to revolutionize the packaging industry. Their commitment to both innovation and environmental impact is truly inspiring.",
            avatar: "AK",
            image: "https://placehold.co/100x100.png"
        },
        {
            name: "Dr. Kenji Tanaka",
            title: "Head of R&D, QuantumLeap Computing",
            quote: "The strategic foresight from Hasta Inc. allowed us to pivot our quantum computing research toward a commercially viable application. Their ability to bridge the gap between deep tech and market needs is exceptional. They are more than consultants; they are true partners in innovation.",
            avatar: "KT",
            image: "https://placehold.co/100x100.png"
        }
    ];

  return (
    <section id="testimonials">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            What Our Clients Say
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-muted-foreground md:text-xl">
            We're proud to have partnered with some of the most innovative minds in the industry. Here's what they have to say about their experience with Hasta Inc.
          </p>
        </div>
        <Carousel className="w-full max-w-4xl mx-auto">
          <CarouselContent>
            {testimonialList.map((testimonial, index) => (
              <CarouselItem key={index}>
                <div className="p-4">
                  <Card>
                    <CardContent className="p-8 text-center flex flex-col items-center">
                        <p className="text-lg md:text-xl italic mb-6">"{testimonial.quote}"</p>
                        <div className="flex items-center flex-col">
                            <Avatar className="mb-2">
                                <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint="person portrait" />
                                <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                            </Avatar>
                            <p className="font-semibold">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.title}</p>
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

export default Testimonials;
