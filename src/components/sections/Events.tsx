import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Clock, MapPin } from 'lucide-react';

const Events = () => {
    const eventList = [
        {
            date: "OCT 28, 2024",
            title: "Innovator's Summit 2024",
            location: "Virtual Event",
            time: "9:00 AM - 5:00 PM EST",
            description: "Join industry leaders, investors, and founders for a day of keynotes and panels on the future of technology and venture capital."
        },
        {
            date: "NOV 15, 2024",
            title: "Workshop: From Idea to MVP",
            location: "New York HQ",
            time: "1:00 PM - 4:00 PM EST",
            description: "A hands-on workshop designed to help early-stage founders define their minimum viable product and go-to-market strategy."
        },
        {
            date: "DEC 05, 2024",
            title: "Webinar: The Rise of 3D Commerce",
            location: "Online",
            time: "2:00 PM - 3:00 PM EST",
            description: "Explore how interactive 3D technology is reshaping e-commerce, with case studies from leading brands."
        }
    ];

  return (
    <section id="events" className="bg-card">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Upcoming Events
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-muted-foreground md:text-xl">
            Connect with us at our upcoming events. We host a variety of workshops, summits, and webinars to foster innovation and build community.
          </p>
        </div>
        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {eventList.map(event => (
                <Card key={event.title} className="flex flex-col">
                    <CardContent className="p-6 flex flex-col flex-grow">
                        <p className="text-sm font-semibold text-primary mb-2">{event.date}</p>
                        <h3 className="text-xl font-bold mb-3">{event.title}</h3>
                        <div className="space-y-2 text-muted-foreground mb-4">
                            <p className="flex items-center gap-2"><MapPin className="w-4 h-4"/> {event.location}</p>
                            <p className="flex items-center gap-2"><Clock className="w-4 h-4"/> {event.time}</p>
                        </div>
                        <p className="text-muted-foreground mb-4 flex-grow">{event.description}</p>
                        <Button variant="outline">Register Now</Button>
                    </CardContent>
                </Card>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
