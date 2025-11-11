import { Card } from "@/components/ui/card";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";

export const EducationSection = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4">
          Let's Clear Up Some Myths
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Understanding nutrition basics helps you make better choices for your health journey
        </p>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="p-6 bg-gradient-card shadow-soft hover:shadow-medium transition-all">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-destructive/10">
                <AlertCircle className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Common Myth</h3>
                <p className="text-sm text-muted-foreground">
                  "Protein powder and creatine are dangerous drugs that harm your kidneys and liver."
                </p>
              </div>
            </div>
          </Card>
          
          <Card className="p-6 bg-gradient-card shadow-soft hover:shadow-medium transition-all">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">The Reality</h3>
                <p className="text-sm text-muted-foreground">
                  Protein powder is just concentrated food protein (from milk, soy, or peas). Creatine is a natural compound found in meat and fish.
                </p>
              </div>
            </div>
          </Card>
          
          <Card className="p-6 bg-gradient-card shadow-soft hover:shadow-medium transition-all">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-secondary/10">
                <Info className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Safe & Effective</h3>
                <p className="text-sm text-muted-foreground">
                  Both are well-researched supplements. They're safe for healthy individuals and can support your fitness goals when used properly.
                </p>
              </div>
            </div>
          </Card>
        </div>
        
        <div className="mt-12 max-w-4xl mx-auto">
          <Card className="p-8 bg-accent/5 border-accent/20">
            <h3 className="font-semibold text-xl mb-4 text-center">Remember</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span>Whole foods should always be your primary nutrition source</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span>Supplements are helpers, not replacements for a balanced diet</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span>Consult a healthcare professional before starting any new supplement</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span>Focus on affordable, locally available foods first - supplements are optional</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
};
