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
import { MarketCategory, Testimonial, faqData, marketCategories, testimonials, Partner, partners } from "@/lib/placeholder-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CheckCircle, ChevronRight, TrendingUp } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

function HeroSection() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-hyperrealistic');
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
          The Stock Market of Everything
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl text-foreground/80">
          From election outcomes to box office hits, trade on what you know.
          Myriad is a global prediction market where you can profit from your forecasts.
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
            The world is full of questions. Find one you can answer and place your bet on the future.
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
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-hyperrealistic');
  const backgroundImage = PlaceHolderImages.find(p => p.id === 'section-background-texture');

  return (
    <section id="about" className="relative py-16 md:py-24">
      {backgroundImage && (
        <Image
          src={backgroundImage.imageUrl}
          alt={backgroundImage.description}
          fill
          className="object-cover"
          data-ai-hint={backgroundImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-background/80" />
      <div className="relative container grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            The Power of Collective Insight
          </h2>
          <p className="mt-4 text-foreground/80">
            Myriad is more than a platform; it's a global intelligence network. We transform expertise and opinion into tradable insights. By buying and selling shares in the outcomes of events, our users collectively generate real-time forecasts on everything from technological breakthroughs to political shifts.
          </p>
          <ul className="mt-6 space-y-4">
            <li className="flex items-start">
              <CheckCircle className="h-6 w-6 text-primary mr-3 mt-1 shrink-0" />
              <span>
                <strong className="font-semibold">Diverse Markets:</strong> Trade on hundreds of topics you're passionate about, from global politics to local sports.
              </span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-6 w-6 text-primary mr-3 mt-1 shrink-0" />
              <span>
                <strong className="font-semibold">Dynamic Odds:</strong> Prices aren't set by us; they're set by you. Watch the crowd's wisdom evolve in real-time.
              </span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-6 w-6 text-primary mr-3 mt-1 shrink-0" />
              <span>
                <strong className="font-semibold">Low & Transparent Fees:</strong> We only succeed when you do. We charge a small fee on profits, not trades, ensuring our incentives are aligned with yours.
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
            Focus on your predictions. We keep fees low and straightforward so you can trade with confidence.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Points Markets</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold font-headline">Free</p>
              <p className="mt-2 text-foreground/70">Hone your forecasting skills and learn the dynamics of prediction markets—all without any financial risk.</p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-2 text-primary" /> Unlimited Trading</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-2 text-primary" /> Compete on Leaderboards</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-2 text-primary" /> Access to All Categories</li>
              </ul>
              <Button className="w-full mt-6" variant="secondary" disabled>Included in All Accounts</Button>
            </CardContent>
          </Card>
          <Card className="border-primary shadow-lg scale-105">
            <CardHeader>
              <CardTitle>USD₮ Markets</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold font-headline">2% <span className="text-lg font-normal">Fee on Winnings</span></p>
              <p className="mt-2 text-foreground/70">Put your knowledge to the test. Trade with real value on our secure and transparent markets to earn real profits.</p>
               <ul className="mt-6 space-y-3">
                <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-2 text-primary" /> All Features from Points Markets</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-2 text-primary" /> Real Profit/Loss</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-2 text-primary" /> Secure Wallet Integration</li>
              </ul>
              <Button className="w-full mt-6">Start Trading Now</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>API Access</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold font-headline">Custom</p>
              <p className="mt-2 text-foreground/70">Build, automate, and integrate. Get programmatic access to our market data and trading engine.</p>
               <ul className="mt-6 space-y-3">
                <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-2 text-primary" /> REST & WebSocket APIs</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-2 text-primary" /> High Rate Limits</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 mr-2 text-primary" /> Dedicated Support for Pro Traders</li>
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
    const backgroundImage = PlaceHolderImages.find(p => p.id === 'section-background-texture');
  return (
    <section id="testimonials" className="relative py-16 md:py-24">
        {backgroundImage && (
            <Image
            src={backgroundImage.imageUrl}
            alt={backgroundImage.description}
            fill
            className="object-cover"
            data-ai-hint={backgroundImage.imageHint}
            />
        )}
        <div className="absolute inset-0 bg-background/80" />
      <div className="relative container">
        <div className="text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            Trusted by Forecasters
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-foreground/80">
            See what our users are saying about their experience on Myriad.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-xs sm:max-w-lg md:max-w-2xl lg:max-w-4xl xl:max-w-6xl mx-auto mt-12"
        >
          <CarouselContent className="-ml-8">
            {testimonials.map((testimonial: Testimonial) => {
               const image = PlaceHolderImages.find(img => img.id === testimonial.imageId);
              return (
              <CarouselItem key={testimonial.name} className="pl-8 basis-full md:basis-1/2 lg:basis-1/3">
                <Card className="flex flex-col h-full bg-card/70 backdrop-blur-sm">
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
              </CarouselItem>
            )})}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}

function PartnersSection() {
  const backgroundImage = PlaceHolderImages.find(p => p.id === 'section-background-texture');

  return (
    <section id="partners" className="relative py-16 md:py-24">
      {backgroundImage && (
            <Image
            src={backgroundImage.imageUrl}
            alt={backgroundImage.description}
            fill
            className="object-cover"
            data-ai-hint={backgroundImage.imageHint}
            />
        )}
      <div className="absolute inset-0 bg-background/90" />
      <div className="relative container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            Driving the Future, Together
          </h2>
          <p className="mt-4 text-foreground/80">
            We collaborate with industry leaders, data providers, and academic institutions to push the boundaries of predictive technology and create a more transparent future.
          </p>
        </div>

        <div className="relative mt-12 md:mt-16 flex flex-col gap-6 md:gap-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_10%,black_90%,transparent_100%)]">
          {/* Lane 1 */}
          <div className="flex w-max animate-scroll-ltr space-x-16 md:space-x-20">
            {[...partners, ...partners].map((partner, index) => {
              const image = PlaceHolderImages.find(p => p.id === partner.imageId);
              return (
                <div key={`${partner.id}-ltr-${index}`} className="flex-shrink-0" title={partner.name}>
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={partner.name}
                      width={158}
                      height={48}
                      className="h-8 md:h-10 w-auto object-contain filter grayscale transition-all duration-300 hover:grayscale-0 opacity-70 hover:opacity-100"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                </div>
              );
            })}
          </div>
          {/* Lane 2 */}
          <div className="flex w-max animate-scroll-rtl space-x-16 md:space-x-20">
            {[...partners, ...partners].reverse().map((partner, index) => {
              const image = PlaceHolderImages.find(p => p.id === partner.imageId);
              return (
                <div key={`${partner.id}-rtl-${index}`} className="flex-shrink-0" title={partner.name}>
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={partner.name}
                      width={158}
                      height={48}
                      className="h-8 md:h-10 w-auto object-contain filter grayscale transition-all duration-300 hover:grayscale-0 opacity-70 hover:opacity-100"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                </div>
              );
            })}
          </div>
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
      <PartnersSection />
      <FaqSection />
    </>
  );
}
