"use client";

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { getLowStockPrediction } from '@/app/actions';
import type { PredictLowStockOutput } from '@/ai/flows/low-stock-prediction';
import { BrainCircuit, Loader2, Lightbulb, TrendingUp, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { withAuth } from '@/hocs/with-auth';

const formSchema = z.object({
  supplyName: z.string().min(2, { message: "Supply name must be at least 2 characters." }),
  currentStockLevel: z.coerce.number().positive({ message: "Stock level must be positive." }),
  reorderPoint: z.coerce.number().positive({ message: "Reorder point must be positive." }),
  leadTimeDays: z.coerce.number().min(0, { message: "Lead time cannot be negative." }),
  usageHistory: z.string().min(10, { message: "Please provide some usage history." }),
});

type FormValues = z.infer<typeof formSchema>;

function StockPredictionPage() {
  const [prediction, setPrediction] = useState<PredictLowStockOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      supplyName: "Amoxicillin 500mg Capsules",
      currentStockLevel: 250,
      reorderPoint: 100,
      leadTimeDays: 7,
      usageHistory: "Past 3 months usage: Month 1: 150 units, Month 2: 180 units, Month 3: 165 units. Usage is higher on Mondays and Tuesdays.",
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setPrediction(null);
    setError(null);
    
    const result = await getLowStockPrediction(data);

    if (result.success) {
      setPrediction(result.data);
    } else {
      setError(result.error);
      toast({
        variant: "destructive",
        title: "Prediction Failed",
        description: result.error,
      });
    }

    setIsLoading(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <BrainCircuit className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold font-headline">Low Stock Prediction</h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Analyze Supply</CardTitle>
            <CardDescription>Enter supply details to predict when stock will be low.</CardDescription>
          </CardHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="supplyName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Supply Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Gauze Pads" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="currentStockLevel"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Current Stock</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="reorderPoint"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Reorder Point</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                   <FormField
                    control={form.control}
                    name="leadTimeDays"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Lead Time (Days)</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                 <FormField
                  control={form.control}
                  name="usageHistory"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Usage History & Trends</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Describe historical usage, trends, seasonality, etc." {...field} rows={5} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {isLoading ? 'Analyzing...' : 'Predict'}
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>

        <div className="space-y-4">
          <Card className="min-h-[400px] flex flex-col">
            <CardHeader>
              <CardTitle>AI Prediction</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow flex items-center justify-center">
              {isLoading && <Loader2 className="h-16 w-16 animate-spin text-primary" />}
              {!isLoading && !prediction && !error && (
                <div className="text-center text-muted-foreground">
                  <p>Prediction results will appear here.</p>
                </div>
              )}
              {error && (
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              {prediction && (
                <div className="space-y-6 text-sm w-full">
                  <Alert variant={prediction.confidenceLevel.toLowerCase() === 'high' ? 'default' : 'destructive'}>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Predicted Low Stock Date: {prediction.predictedLowStockDate}</AlertTitle>
                    <AlertDescription>Confidence Level: <span className="font-semibold">{prediction.confidenceLevel}</span></AlertDescription>
                  </Alert>
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold flex items-center mb-1"><TrendingUp className="w-4 h-4 mr-2" />Reasoning</h3>
                      <p className="text-muted-foreground bg-secondary p-3 rounded-md">{prediction.reasoning}</p>
                    </div>
                    <div>
                       <h3 className="font-semibold flex items-center mb-1"><Lightbulb className="w-4 h-4 mr-2" />Suggested Action</h3>
                       <p className="text-muted-foreground bg-secondary p-3 rounded-md">{prediction.suggestedAction}</p>
                    </div>
                  </div>

                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default withAuth(StockPredictionPage, ["Super Admin", "Stock Manager"]);
