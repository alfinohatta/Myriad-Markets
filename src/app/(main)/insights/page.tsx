import { InsightsForm } from "./form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function InsightsPage() {
  return (
    <div className="container py-8 md:py-12">
      <div className="mx-auto max-w-3xl">
        <Card className="border-none shadow-none">
          <CardHeader className="text-center">
            <CardTitle className="font-headline text-3xl md:text-4xl">
              AI Market Insights
            </CardTitle>
            <CardDescription className="text-lg">
              Get an edge with AI-powered analysis. Describe a complex market event
              to generate a concise summary and identify key factors.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <InsightsForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
