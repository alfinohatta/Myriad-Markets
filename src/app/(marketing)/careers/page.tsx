import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

const jobOpenings = [
  {
    title: "Senior Frontend Engineer",
    location: "Remote (Global)",
    department: "Engineering",
  },
  {
    title: "Product Manager - Crypto Markets",
    location: "New York, NY",
    department: "Product",
  },
  {
    title: "Quantitative Trader",
    location: "Remote (US)",
    department: "Trading",
  },
  {
    title: "Community Manager",
    location: "Remote (EU)",
    department: "Marketing",
  },
];

export default function CareersPage() {
  return (
    <div className="container py-16 md:py-24">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Join Our Team</h1>
        <p className="mt-4 text-lg text-foreground/80">
          We're building the future of information aggregation and social trading.
          If you're passionate about technology, finance, and forecasting,
          we want to hear from you.
        </p>
      </div>

      <div className="mt-16 max-w-4xl mx-auto">
        <h2 className="font-headline text-2xl font-bold mb-6">Open Positions</h2>
        <div className="space-y-4">
          {jobOpenings.map((job) => (
            <Card key={job.title}>
              <div className="p-6 flex flex-col sm:flex-row justify-between sm:items-center">
                <div>
                  <h3 className="text-xl font-semibold">{job.title}</h3>
                  <p className="text-muted-foreground mt-1">
                    {job.department} &middot; {job.location}
                  </p>
                </div>
                <Button variant="ghost" className="mt-4 sm:mt-0">
                  Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
