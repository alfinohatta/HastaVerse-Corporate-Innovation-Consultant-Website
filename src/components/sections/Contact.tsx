
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, Phone, MapPin } from 'lucide-react';
import Scene from '../3d/Scene';

const Contact = () => {
  return (
    <section id="contact">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Connect with a Click
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-muted-foreground md:text-xl">
            Ready to bring your idea to life? We're here to help. Contact us to start your journey into the future.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <Card>
            <CardContent className="p-6">
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input placeholder="Your Name" />
                    <Input type="email" placeholder="Your Email" />
                </div>
                <Input placeholder="Subject of your inquiry" />
                <Textarea placeholder="Tell us about your project..." rows={6} />
                <Button type="submit" className="w-full">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                    <MapPin className="w-6 h-6 text-primary"/>
                </div>
                <div>
                    <h3 className="text-xl font-semibold">Our Location</h3>
                    <p className="text-muted-foreground">123 Innovation Avenue, Suite 100, San Francisco, CA 94105, USA</p>
                </div>
            </div>
             <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                    <Mail className="w-6 h-6 text-primary"/>
                </div>
                <div>
                    <h3 className="text-xl font-semibold">Email Us</h3>
                    <p className="text-muted-foreground">contact@hasta-inc.com</p>
                </div>
            </div>
             <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                    <Phone className="w-6 h-6 text-primary"/>
                </div>
                <div>
                    <h3 className="text-xl font-semibold">Call Us</h3>
                    <p className="text-muted-foreground">(415) 555-0123</p>
                </div>
            </div>
            <div className="mt-4 min-h-[400px]">
              <div className="rounded-lg w-full h-full">
                <Scene geometryType="cone" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
