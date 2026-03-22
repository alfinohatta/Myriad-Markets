import Image from "next/image";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";
import { MarketCategory, Testimonial, faqData, marketCategories, testimonials } from "@/lib/placeholder-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CheckCircle, ChevronRight, TrendingUp } from "lucide-react";

function HeroSection() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-3d-abstract');
  return (
    <section className="relative w-full h-[70vh] min-h-[500px] max-h-[720px] overflow-hidden">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center p-4">
        <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter !leading-tight">
          Trade the Future. Today.
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl text-foreground/80">
          Myriad is a prediction markets platform where users trade on the
          outcomes of future events across crypto, sports, politics, and more.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" className="font-bold">
            <Link href="#markets">Explore Markets</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="font-bold bg-background/50 backdrop-blur-sm">
            <Link href="/portfolio">View Portfolio</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function MarketsSection() {
  return (
    <section id="markets" className="py-16 md:py-24">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            Active Prediction Markets
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-foreground/80">
            Buy and sell predictions on events shaping the world. Odds are
            powered by collective trading.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {marketCategories.map((category: MarketCategory) => {
            const image = PlaceHolderImages.find(img => img.id === category.imageId);
            return (
              <Card key={category.id} className="group overflow-hidden transition-shadow hover:shadow-lg">
                <CardHeader className="p-0">
                  <div className="relative h-48 w-full">
                    {image && (
                      <Image
                        src={image.imageUrl}
                        alt={category.title}
                        fill
                        className="object-cover transition-transform group-hover:scale-105"
                        data-ai-hint={image.imageHint}
                      />
                    )}
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <h3 className="font-headline text-xl font-bold">{category.title}</h3>
                  <p className="mt-2 text-foreground/70">{category.description}</p>
                  <Button variant="link" asChild className="mt-4 p-0 font-bold">
                    <Link href="#">
                      View Markets <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-team');
  return (
    <section id="about" className="py-16 md:py-24 bg-secondary">
      <div className="container grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            What is Myriad Markets?
          </h2>
          <p className="mt-4 text-foreground/80">
            Myriad transforms forecasting into a tradable, social experience. Our platform lets you buy and sell predictions on future events, with market odds shaped by collective trading activity. We provide a dynamic way to stay informed and potentially profit from your insights.
          </p>
          <ul className="mt-6 space-y-4">
            <li className="flex items-start">
              <CheckCircle className="h-6 w-6 text-primary mr-3 mt-1 shrink-0" />
              <span>
                <strong className="font-semibold">Trade on Real-World Events:</strong> From crypto prices to election outcomes, find markets that matter to you.
              </span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-6 w-6 text-primary mr-3 mt-1 shrink-0" />
              <span>
                <strong className="font-semibold">Live Odds:</strong> Market prices reflect the crowd's wisdom, updating in real-time.
              </span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-6 w-6 text-primary mr-3 mt-1 shrink-0" />
              <span>
                <strong className="font-semibold">AI-Powered Insights:</strong> Use our unique AI tool to analyze complex events and gain an edge.
              </span>
            </li>
          </ul>
        </div>
        <div className="order-1 md:order-2">
          {aboutImage && (
            <Image
              src={aboutImage.imageUrl}
              alt="Myriad team discussion"
              width={600}
              height={400}
              className="rounded-lg shadow-lg"
              data-ai-hint={aboutImage.imageHint}
            />
          )}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section id="pricing" className="py-16 md:py-24">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-foreground/80">
            Focus on your predictions. We keep fees low and straightforward.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Points Markets</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold font-headline">Free</p>
              <p className="mt-2 text-foreground/70">Practice and learn without risk.</p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-2 text-primary" /> Unlimited Trading</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-2 text-primary" /> Compete on Leaderboards</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-2 text-primary" /> Access to All Categories</li>
              </ul>
              <Button className="w-full mt-6" variant="secondary" disabled>Included</Button>
            </CardContent>
          </Card>
          <Card className="border-primary shadow-lg scale-105">
            <CardHeader>
              <CardTitle>USD₮ Markets</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold font-headline">2% <span className="text-lg font-normal">Fee on Winnings</span></p>
              <p className="mt-2 text-foreground/70">Trade with real stakes.</p>
               <ul className="mt-6 space-y-3">
                <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-2 text-primary" /> All Features from Points Markets</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-2 text-primary" /> Real Profit/Loss</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-2 text-primary" /> Secure Wallet Integration</li>
              </ul>
              <Button className="w-full mt-6">Get Started</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>API Access</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold font-headline">Custom</p>
              <p className="mt-2 text-foreground/70">For algorithmic traders and developers.</p>
               <ul className="mt-6 space-y-3">
                <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-2 text-primary" /> REST & WebSocket APIs</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-2 text-primary" /> High Rate Limits</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-2 text-primary" /> Dedicated Support</li>
              </ul>
              <Button className="w-full mt-6" variant="outline">Contact Sales</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            Trusted by Forecasters
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-foreground/80">
            See what our users are saying about their experience on Myriad.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial: Testimonial) => {
             const image = PlaceHolderImages.find(img => img.id === testimonial.imageId);
            return (
            <Card key={testimonial.name} className="flex flex-col">
              <CardContent className="p-6 flex-grow">
                <p className="text-foreground/80">"{testimonial.quote}"</p>
              </CardContent>
              <CardHeader className="flex flex-row items-center gap-4 pt-0">
                 <Avatar>
                   {image && <AvatarImage src={image.imageUrl} alt={testimonial.name} data-ai-hint={image.imageHint} />}
                  <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="text-sm text-foreground/60">{testimonial.handle}</p>
                </div>
              </CardHeader>
            </Card>
          )})}
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section id="faq" className="py-16 md:py-24">
      <div className="container max-w-3xl mx-auto">
        <div className="text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-foreground/80">
            Have questions? We have answers.
          </p>
        </div>
        <Accordion type="single" collapsible className="w-full mt-12">
          {faqData.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-foreground/80">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <MarketsSection />
      <AboutSection />
      <PricingSection />
      <TestimonialsSection />
      <FaqSection />
    </>
  );
}
