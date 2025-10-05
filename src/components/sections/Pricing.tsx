import { useState } from "react";
import { Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import GetStartedDialog from "@/components/GetStartedDialog";

const Pricing = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<string>("");
  const packages = [
    {
      name: "Starter",
      price: "₹999",
      duration: "per video",
      description: "Perfect for individual videos and small projects",
      features: [
        "Up to 3 minutes video",
        "Basic color correction",
        "Simple transitions",
        "Background music",
        "2 revisions",
        "HD 1080p export",
      ],
      popular: false,
    },
    {
      name: "Professional",
      price: "₹2,499",
      duration: "per video",
      description: "Ideal for businesses and content creators",
      features: [
        "Up to 10 minutes video",
        "Advanced color grading",
        "Custom transitions & effects",
        "Sound design & mixing",
        "Motion graphics",
        "5 revisions",
        "4K export",
        "Fast delivery (2 days)",
      ],
      popular: true,
    },
    {
      name: "Premium",
      price: "₹9,999",
      duration: "monthly",
      description: "Complete content creation solution",
      features: [
        "20 videos per month",
        "Unlimited revisions",
        "Priority support",
        "Social media optimization",
        "Content strategy",
        "Thumbnail design",
        "Caption & hashtag research",
        "Analytics & reporting",
      ],
      popular: false,
    },
  ];

  const handleGetStarted = (packageName: string) => {
    setSelectedPackage(packageName);
    setDialogOpen(true);
  };

  return (
    <section id="pricing" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Pricing <span className="text-primary">Packages</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transparent pricing for every budget. Choose the package that fits your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <Card
              key={index}
              className={`p-8 bg-card border-border hover:border-primary transition-all duration-300 relative animate-fade-in ${
                pkg.popular ? "border-primary shadow-xl shadow-primary/20 scale-105" : ""
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                <p className="text-sm text-muted-foreground">{pkg.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <Check className="text-primary mr-2 flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={() => handleGetStarted(pkg.name)}
                className={`w-full ${
                  pkg.popular
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/90"
                }`}
              >
                Get Started
              </Button>
            </Card>
          ))}
        </div>
      </div>
      <GetStartedDialog 
        open={dialogOpen} 
        onOpenChange={setDialogOpen}
        packageName={selectedPackage}
      />
    </section>
  );
};

export default Pricing;
