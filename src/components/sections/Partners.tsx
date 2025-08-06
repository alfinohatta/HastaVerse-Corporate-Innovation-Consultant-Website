import Image from 'next/image';

const Partners = () => {
    const partnerLogos = [
        { name: "Innovate Ventures", hint: "company logo" },
        { name: "Future Capital", hint: "company logo" },
        { name: "Tech Growth Equity", hint: "company logo" },
        { name: "Synergy Labs", hint: "company logo" },
        { name: "Nexus Accelerator", hint: "company logo" },
        { name: "Ecosystem Fund", hint: "company logo" },
    ];
  return (
    <section id="partners">
        <div className="container">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Our Trusted Partners
                </h2>
                <p className="mt-4 mx-auto max-w-2xl text-muted-foreground md:text-xl">
                    We collaborate with leading venture capitalists, accelerators, and corporate partners to create a powerful ecosystem for our portfolio companies.
                </p>
            </div>
            <div className="max-w-5xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
                    {partnerLogos.map((partner, index) => (
                        <div key={index} className="flex justify-center">
                            <Image
                                src="https://placehold.co/150x60.png"
                                alt={partner.name}
                                width={150}
                                height={60}
                                className="object-contain"
                                data-ai-hint={partner.hint}
                             />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
  );
};

export default Partners;
