import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { MapPin, Briefcase } from 'lucide-react';

const Careers = () => {
    const jobOpenings = [
        {
            title: "Senior Innovation Strategist",
            location: "New York, NY",
            type: "Full-time",
            description: "Lead consulting engagements, develop innovation frameworks, and mentor junior consultants. Requires 7+ years of experience in strategy or venture capital."
        },
        {
            title: "3D Design & Motion Graphics Artist",
            location: "Remote",
            type: "Contract",
            description: "Create compelling 3D realistic characters and motion animations for our digital platforms and client projects. Proficiency in Blender, Cinema 4D, or similar is a must."
        },
        {
            title: "Venture Analyst",
            location: "San Francisco, CA",
            type: "Full-time",
            description: "Analyze market trends, conduct due diligence on startups, and support our investment thesis development. Ideal for candidates with 2-4 years in finance or tech."
        },
        {
            title: "Marketing & Community Manager",
            location: "Remote",
            type: "Full-time",
            description: "Grow the HastaVerse brand, manage our online communities, and coordinate events. Looking for a creative and data-driven marketing professional."
        }
    ];

  return (
    <section id="careers" className="bg-card">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Join Our Team
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-muted-foreground md:text-xl">
            We are always looking for passionate, innovative minds to help us build the future. If you're ready to make an impact, explore our open positions.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {jobOpenings.map(job => (
                 <Card key={job.title}>
                    <CardHeader>
                        <CardTitle>{job.title}</CardTitle>
                        <CardDescription className="flex items-center gap-4 pt-2">
                           <span className="flex items-center gap-2"><MapPin className="w-4 h-4"/>{job.location}</span>
                           <span className="flex items-center gap-2"><Briefcase className="w-4 h-4"/>{job.type}</span>
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{job.description}</p>
                    </CardContent>
                    <CardFooter>
                        <Button>Apply Now</Button>
                    </CardFooter>
                 </Card>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Careers;
