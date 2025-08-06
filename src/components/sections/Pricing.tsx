import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Check } from 'lucide-react';

const Pricing = () => {
    const tiers = [
        {
            name: "Ignition",
            price: "Project-Based",
            description: "For early-stage startups and founders with an idea.",
            features: [
                "Viability Assessment",
                "Market Research & Analysis",
                "Initial Pitch Deck Creation",
                "2 Strategy Sessions"
            ],
            cta: "Get Started"
        },
        {
            name: "Accelerator",
            price: "Retainer",
            description: "For businesses ready to build, launch, and find product-market fit.",
            features: [
                "Everything in Ignition, plus:",
                "MVP Development & Prototyping",
                "Go-to-Market Strategy",
                "Fundraising Support",
                "Weekly Strategy Sessions"
            ],
            cta: "Choose Plan",
            popular: true
        },
        {
            name: "Enterprise",
            price: "Custom",
            description: "For established corporations seeking to innovate.",
            features: [
                "Corporate Innovation Labs",
                "Intrapreneurship Programs",
                "Strategic Partnership Sourcing",
                "Dedicated Consulting Team"
            ],
            cta: "Contact Sales"
        }
    ];

  return (
    <section id="pricing">
        <div className="container">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Flexible Plans for Your Ambition
                </h2>
                <p className="mt-4 mx-auto max-w-2xl text-muted-foreground md:text-xl">
                    Choose the right level of partnership to match your innovation goals. We offer transparent pricing tailored to your needs.
                </p>
            </div>
            <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
                {tiers.map(tier => (
                    <Card key={tier.name} className={tier.popular ? "border-primary shadow-lg" : ""}>
                        <CardHeader>
                            {tier.popular && <p className="text-sm font-semibold text-primary mb-2">Most Popular</p>}
                            <CardTitle>{tier.name}</CardTitle>
                            <p className="text-3xl font-bold pt-4">{tier.price}</p>
                            <CardDescription>{tier.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <ul className="space-y-3">
                                {tier.features.map(feature => (
                                    <li key={feature} className="flex items-start">
                                        <Check className="w-5 h-5 text-green-500 mr-2 shrink-0"/>
                                        <span className="text-muted-foreground">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full" variant={tier.popular ? 'default' : 'outline'}>{tier.cta}</Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    </section>
  );
};

export default Pricing;
