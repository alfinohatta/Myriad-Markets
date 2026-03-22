"use client";

import { useFormState, useFormStatus } from "react-dom";
import { getMarketInsight, type AIState } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Wand2, Loader2, AlertTriangle, Check, CornerDownLeft } from "lucide-react";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Generate Insights
        </>
      )}
    </Button>
  );
}

export function InsightsForm() {
  const initialState: AIState = { message: null, errors: {}, data: null };
  const [state, dispatch] = useFormState(getMarketInsight, initialState);

  return (
    <div>
      <form action={dispatch} className="space-y-4">
        <div className="space-y-2">
          <Textarea
            id="marketEventDescription"
            name="marketEventDescription"
            placeholder="e.g., 'The Federal Reserve announced a 25 basis point interest rate hike to combat inflation. How will this affect the tech sector and the broader S&P 500?'"
            rows={5}
            className="text-base"
            aria-describedby="description-error"
          />
          {state.errors?.marketEventDescription && (
            <p id="description-error" className="text-sm text-destructive">
              {state.errors.marketEventDescription.join(", ")}
            </p>
          )}
        </div>
        <SubmitButton />
        <p className="text-xs text-center text-muted-foreground flex items-center justify-center">
            Press <CornerDownLeft className="h-3 w-3 mx-1"/> to submit
        </p>
      </form>

      {state.message && state.errors && Object.keys(state.errors).length === 0 && !state.data && (
         <div className="mt-6">
            <Card className="bg-destructive/10 border-destructive">
                <CardHeader className="flex-row items-center gap-4 space-y-0">
                    <AlertTriangle className="h-6 w-6 text-destructive" />
                    <CardTitle className="m-0 text-destructive">Analysis Failed</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>{state.message}</p>
                </CardContent>
            </Card>
        </div>
      )}

      {state.data && (
        <div className="mt-8 space-y-6 animate-in fade-in duration-500">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80">{state.data.summary}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Key Influencing Factors</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {state.data.keyInfluencingFactors.map((factor, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="h-5 w-5 mr-3 mt-1 shrink-0 text-primary" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
