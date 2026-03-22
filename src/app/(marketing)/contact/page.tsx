import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, HelpCircle, Briefcase } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="container py-16 md:py-24">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Get In Touch</h1>
        <p className="mt-4 text-lg text-foreground/80">
          We're here to help and answer any question you might have. We look forward to hearing from you.
        </p>
      </div>

      <Card className="max-w-4xl mx-auto mt-16 overflow-hidden">
        <div className="grid md:grid-cols-2">
          <div className="p-8 bg-muted/50">
            <h2 className="text-2xl font-bold font-headline">Contact Information</h2>
            <p className="mt-2 text-muted-foreground">
              Find the right contact for your inquiry below. For general questions, please use the contact form.
            </p>
            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 text-primary p-3 rounded-full">
                    <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">General Inquiries</h3>
                  <p className="text-muted-foreground text-sm">For all general questions and feedback.</p>
                  <a href="mailto:hello@myriad.markets" className="text-primary text-sm font-medium mt-1 inline-block">
                    hello@myriad.markets
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                 <div className="bg-primary/10 text-primary p-3 rounded-full">
                    <HelpCircle className="h-5 w-5" />
                 </div>
                <div>
                  <h3 className="font-semibold">Support</h3>
                  <p className="text-muted-foreground text-sm">Get help with your account or trades.</p>
                   <a href="mailto:support@myriad.markets" className="text-primary text-sm font-medium mt-1 inline-block">
                    support@myriad.markets
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                 <div className="bg-primary/10 text-primary p-3 rounded-full">
                    <Briefcase className="h-5 w-5" />
                 </div>
                <div>
                  <h3 className="font-semibold">Partnerships & Press</h3>
                  <p className="text-muted-foreground text-sm">For business and media inquiries.</p>
                   <a href="mailto:partners@myriad.markets" className="text-primary text-sm font-medium mt-1 inline-block">
                    partners@myriad.markets
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="p-8">
             <h2 className="text-2xl font-bold font-headline">Send us a Message</h2>
            <form className="space-y-4 mt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Your Name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="your@email.com" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="What is this about?" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" rows={5} placeholder="Your message..." />
              </div>
              <Button type="submit" className="w-full">Send Message</Button>
            </form>
          </div>
        </div>
      </Card>
    </div>
  );
}