import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import StickyNav from "@/components/StickyNav";
import MinimalFooter from "@/components/MinimalFooter";
import { SEO } from "@/components/SEO";
import { courseSchema, generateBreadcrumbSchema } from "@/utils/structuredData";

const EnglishMedium = () => {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.prorealtorsacademy.com/" },
    { name: "English Medium", url: "https://www.prorealtorsacademy.com/english" }
  ]);

  const combinedSchema = {
    "@context": "https://schema.org",
    "@graph": [courseSchema, breadcrumbSchema]
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="English Course Registration"
        description="Register for our 2-month TVEC-approved real estate course in English. Review online training and payment options for your property career."
        noindex
        canonical="/english"
        keywords="real estate, real estate course, real estate course in Sri Lanka, registered real estate course, government approved real estate course in Sri Lanka, English medium real estate course, online real estate training"
        structuredData={combinedSchema}
      />
      <StickyNav />
      
      <main className="container mx-auto px-4 py-12 mt-20">
        <div className="max-w-5xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-accent text-accent-foreground px-6 py-2 rounded-lg">Register Now</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Choose your preferred payment option to enroll.
            </p>
          </div>

          {/* Payment Plans Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-8 md:items-stretch">
            {/* Full Payment Plan */}
            <Card className="relative overflow-hidden animate-fade-in hover:shadow-elegant transition-all duration-300 hover:scale-[1.02] flex flex-col">
              <div className="absolute top-0 right-0 bg-accent text-accent-foreground px-4 py-1 text-sm font-semibold">
                Best Value
              </div>
              <CardHeader>
                <CardTitle className="text-2xl">Full Payment</CardTitle>
                <CardDescription>Pay once and save more</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col flex-1 gap-6">
                <div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-lg font-bold text-foreground/70 line-through decoration-2 decoration-red-500">Rs. 95,000</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold">Rs. 50,000</span>
                  </div>
                  <p className="text-xl text-accent font-bold mt-3">
                    Save Rs. 45,000 — 47% discount
                  </p>
                </div>

                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm">One-time payment of Rs. 50,000</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm">No further payments required</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm">Maximum savings of Rs. 45,000</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm">Immediate full course access</span>
                  </li>
                </ul>

                <div className="mt-auto pt-4">
                  <Button 
                    className="w-full bg-background text-foreground border-2 border-accent hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                    size="lg"
                    onClick={() => {
                      const url = import.meta.env.VITE_PAYHERE_ENGLISH_FULL_URL;
                      if (url && /^https:\/\//i.test(url)) window.open(url, "_blank", "noopener,noreferrer");
                      else window.alert("Portfolio Demo: Production opens the external PayHere checkout page.");
                    }}
                  >
                    Pay Now
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Installment Plan */}
            <Card className="relative overflow-hidden animate-fade-in hover:shadow-elegant transition-all duration-300 hover:scale-[1.02] flex flex-col">
              <CardHeader>
                <CardTitle className="text-2xl">Installment Plan</CardTitle>
                <CardDescription>Flexible payment option</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col flex-1 gap-6">
                <div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-lg font-bold text-foreground/70 line-through decoration-2 decoration-red-500">Rs. 95,000</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold">Rs. 55,000</span>
                  </div>
                  <p className="text-xl text-accent font-bold mt-3">
                    Save Rs. 40,000 — 42% discount
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="text-sm font-medium mb-2">Payment Breakdown:</div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-sm">Rs. 10,000 registration fee</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-sm">Rs. 25,000 installment 1</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-sm">Rs. 20,000 installment 2</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-sm">Total: Rs. 55,000</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-auto pt-4">
                  <Button 
                    className="w-full bg-background text-foreground border-2 border-accent hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                    size="lg"
                    onClick={() => {
                      const url = import.meta.env.VITE_PAYHERE_ENGLISH_INSTALLMENT_URL;
                      if (url && /^https:\/\//i.test(url)) window.open(url, "_blank", "noopener,noreferrer");
                      else window.alert("Portfolio Demo: Production opens the external PayHere checkout page.");
                    }}
                  >
                    Pay Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Confirmation Note */}
          <div className="text-center text-sm text-muted-foreground animate-fade-in">
            <p>You will receive your confirmation message immediately after payment.</p>
          </div>
        </div>
      </main>

      <MinimalFooter />
    </div>
  );
};

export default EnglishMedium;
