import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Clock } from "lucide-react";

const upcomingEvents = [
  {
    title: "Webinar: Intro to Prediction Markets",
    date: "July 15, 2024",
    time: "2:00 PM EST",
    description: "Join our CEO for a deep dive into the fundamentals of prediction markets and a live demo of the Myriad platform.",
  },
  {
    title: "Community Call: Q3 Roadmap",
    date: "July 22, 2024",
    time: "4:00 PM EST",
    description: "Get a sneak peek at what's coming next for Myriad Markets and participate in a live Q&A with the product team.",
  },
];

export default function EventsPage() {
  return (
    <div className="container py-16 md:py-24">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Events & Webinars</h1>
        <p className="mt-4 text-lg text-foreground/80">
          Connect with our team and community. Join us for live events, AMAs, and educational webinars.
        </p>
      </div>

      <div className="mt-16 max-w-4xl mx-auto">
        <h2 className="font-headline text-2xl font-bold mb-6">Upcoming Events</h2>
        <div className="space-y-6">
          {upcomingEvents.map((event) => (
            <Card key={event.title}>
              <CardHeader>
                <CardTitle>{event.title}</CardTitle>
                <div className="flex items-center text-sm text-muted-foreground gap-4 pt-2">
                   <div className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {event.date}</div>
                   <div className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {event.time}</div>
                </div>
              </CardHeader>
              <CardContent>
                <p>{event.description}</p>
              </CardContent>
              <CardFooter>
                <Button>Register Now</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
         <div className="text-center mt-12">
            <p className="text-muted-foreground">Check back for more events soon!</p>
        </div>
      </div>
    </div>
  );
}
