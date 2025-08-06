
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Rocket, Target, Lightbulb, Users, BarChart } from 'lucide-react';
import Scene from '../3d/Scene';

const Services = () => {
    const serviceList = [
        {
            icon: <Target className="w-8 h-8 text-primary" />,
            title: "Project Viability Analysis",
            description: "We conduct in-depth market research, competitive analysis, and financial modeling to determine the potential of your project, providing a clear 'go' or 'no-go' recommendation."
        },
        {
            icon: <Rocket className="w-8 h-8 text-primary" />,
            title: "Go-to-Market Strategy",
            description: "From defining your target audience to crafting your launch plan, we develop a comprehensive strategy to ensure your product makes a powerful market entry."
        },
        {
            icon: <Lightbulb className="w-8 h-8 text-primary" />,
            title: "Innovation & MVP Prototyping",
            description: "Our team helps you refine your idea and build a minimum viable product (MVP) or 3D prototype to test with real users and attract early investors."
        },
    ];
  return (
    <section id="services" className="bg-card">
        <div className="container">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Our Services
                </h2>
                <p className="mt-4 mx-auto max-w-2xl text-muted-foreground md:text-xl">
                    We provide end-to-end support to transform your vision into a thriving business. Our services are designed to de-risk your venture and accelerate your path to success.
                </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {serviceList.map(service => (
                    <Card key={service.title}>
                        <CardHeader className="flex flex-row items-center gap-4">
                            {service.icon}
                            <CardTitle>{service.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{service.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
            <div className="mt-16 grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <Users className="w-8 h-8 text-primary" />
                        <h3 className="text-xl font-semibold">Stakeholder Ecosystem Access</h3>
                    </div>
                    <p className="text-muted-foreground">Leverage our extensive network of venture capitalists, angel investors, corporate partners, and mentors to secure the support you need to grow.</p>
                    <div className="flex items-center gap-4 mt-6">
                        <BarChart className="w-8 h-8 text-primary" />
                        <h3 className="text-xl font-semibold">Scalable Business Modeling</h3>
                    </div>
                     <p className="text-muted-foreground">We work with you to design a robust and scalable business model that ensures long-term profitability and sustainable growth.</p>
                </div>
                <div className="min-h-[400px]">
                    <Scene geometryType="sphere" />
                </div>
            </div>
        </div>
    </section>
  );
};

export default Services;
