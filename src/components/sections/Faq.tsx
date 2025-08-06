import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const Faq = () => {
    const faqs = [
        {
            question: "What types of companies do you work with?",
            answer: "We partner with a diverse range of organizations, from ambitious startups to established corporations. Our focus is on businesses that are committed to leveraging technology for significant market impact and scalable growth."
        },
        {
            question: "How do you ensure the confidentiality of our ideas?",
            answer: "We operate under strict non-disclosure agreements (NDAs) from the very first conversation. Protecting your intellectual property is a cornerstone of our partnership, and we have robust internal protocols to ensure your ideas remain secure."
        },
        {
            question: "What is your approach to integrating 3D and AI technologies?",
            answer: "We believe in a purpose-driven approach. 3D and AI are not just buzzwords for us; they are powerful tools we strategically integrate to create immersive prototypes, generate deep market insights, and build truly interactive user experiences that drive engagement and validate concepts."
        },
        {
            question: "Can you help with scaling our operations post-launch?",
            answer: "Yes, our partnership extends beyond the initial launch. We provide strategic guidance on scaling operations, optimizing business models for sustainable growth, and navigating the challenges of market expansion to ensure your venture's long-term success."
        },
        {
            question: "What makes Hasta Inc. different from other consultancies?",
            answer: "Our key differentiator is the blend of deep strategic expertise with hands-on, practical support, including cutting-edge 3D visualization and AI-driven insights. We don't just provide recommendations; we partner with you to implement them and achieve tangible results. The 'HastaVerse' is our commitment to immersive, forward-thinking collaboration."
        }
    ];

  return (
    <section id="faq">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-muted-foreground md:text-xl">
            Have questions? We have answers. Here are some of the most common inquiries we receive from prospective clients.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                     <AccordionItem key={index} value={`item-${index}`}>
                        <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                        <AccordionContent>
                           <p className="text-muted-foreground">{faq.answer}</p>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
      </div>
    </section>
  );
};

export default Faq;
