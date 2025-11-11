import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { toast } from "sonner";

export interface UserData {
  age: string;
  gender: string;
  height: string;
  weight: string;
  goal: string;
  activityLevel: string;
  sleepHours: number;
  region: string;
  budget: string;
  dietaryRestrictions: string;
}

interface DietPlanFormProps {
  onSubmit: (data: UserData) => void;
}

export const DietPlanForm = ({ onSubmit }: DietPlanFormProps) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<UserData>({
    age: "",
    gender: "",
    height: "",
    weight: "",
    goal: "",
    activityLevel: "",
    sleepHours: 7,
    region: "",
    budget: "",
    dietaryRestrictions: "",
  });

  const updateFormData = (field: keyof UserData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateStep = () => {
    switch(step) {
      case 1:
        if (!formData.age || !formData.gender || !formData.height || !formData.weight) {
          toast.error("Please fill in all basic information");
          return false;
        }

        // Basic range validation to avoid unit mistakes (e.g., entering grams instead of kg)
        const ageNum = parseFloat(String(formData.age));
        const heightNum = parseFloat(String(formData.height));
        const weightNum = parseFloat(String(formData.weight));

        if (Number.isNaN(ageNum) || ageNum < 12 || ageNum > 100) {
          toast.error("Please enter a valid age (12 - 100)");
          return false;
        }

        if (Number.isNaN(heightNum) || heightNum < 100 || heightNum > 230) {
          toast.error("Please enter height in cm (100 - 230)");
          return false;
        }

        if (Number.isNaN(weightNum) || weightNum < 30 || weightNum > 250) {
          toast.error("Please enter weight in kg (30 - 250)");
          return false;
        }
        break;
      case 2:
        if (!formData.goal || !formData.activityLevel) {
          toast.error("Please select your goal and activity level");
          return false;
        }
        break;
      case 3:
        if (!formData.region || !formData.budget) {
          toast.error("Please select your preferences");
          return false;
        }
        break;
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep()) {
      if (step < 3) {
        setStep(step + 1);
      } else {
        onSubmit(formData);
      }
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <section id="form" className="py-20 min-h-screen flex items-center">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold mb-2">Create Your Diet Plan</h2>
            <p className="text-muted-foreground">Step {step} of 3</p>
            <div className="flex gap-2 mt-4 max-w-xs mx-auto">
              {[1, 2, 3].map(i => (
                <div 
                  key={i} 
                  className={`h-2 flex-1 rounded-full transition-all ${
                    i <= step ? 'bg-primary' : 'bg-muted'
                  }`}
                />
              ))}
            </div>
          </div>

          <Card className="p-8 shadow-medium bg-gradient-card">
            {step === 1 && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold mb-4">Basic Information</h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="age">Age (years)</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="25"
                      value={formData.age}
                      onChange={(e) => updateFormData("age", e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Select value={formData.gender} onValueChange={(v) => updateFormData("gender", v)}>
                      <SelectTrigger id="gender">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="height">Height (cm)</Label>
                    <Input
                      id="height"
                      type="number"
                      placeholder="170"
                      value={formData.height}
                      onChange={(e) => updateFormData("height", e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight (kg)</Label>
                    <Input
                      id="weight"
                      type="number"
                      placeholder="70"
                      value={formData.weight}
                      onChange={(e) => updateFormData("weight", e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold mb-4">Lifestyle & Goals</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="goal">What's your goal?</Label>
                  <Select value={formData.goal} onValueChange={(v) => updateFormData("goal", v)}>
                    <SelectTrigger id="goal">
                      <SelectValue placeholder="Select your goal" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="weight-loss">Weight Loss</SelectItem>
                      <SelectItem value="muscle-gain">Muscle Gain</SelectItem>
                      <SelectItem value="maintenance">Maintain Weight</SelectItem>
                      <SelectItem value="general-health">General Health</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="activity">Activity Level</Label>
                  <Select value={formData.activityLevel} onValueChange={(v) => updateFormData("activityLevel", v)}>
                    <SelectTrigger id="activity">
                      <SelectValue placeholder="How active are you?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sedentary">Sedentary (little/no exercise)</SelectItem>
                      <SelectItem value="light">Lightly Active (1-3 days/week)</SelectItem>
                      <SelectItem value="moderate">Moderately Active (3-5 days/week)</SelectItem>
                      <SelectItem value="very">Very Active (6-7 days/week)</SelectItem>
                      <SelectItem value="extra">Extra Active (athlete/physical job)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Sleep Hours (per night): {formData.sleepHours}h</Label>
                  <Slider
                    value={[formData.sleepHours]}
                    onValueChange={(v) => updateFormData("sleepHours", v[0])}
                    min={4}
                    max={12}
                    step={0.5}
                    className="mt-2"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold mb-4">Food Preferences</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="region">Regional Preference</Label>
                  <Select value={formData.region} onValueChange={(v) => updateFormData("region", v)}>
                    <SelectTrigger id="region">
                      <SelectValue placeholder="Which region's food do you prefer?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="north">North Indian (Roti, Paratha, Paneer)</SelectItem>
                      <SelectItem value="south">South Indian (Dosa, Idli, Sambar)</SelectItem>
                      <SelectItem value="east">East Indian (Rice, Fish, Mishti)</SelectItem>
                      <SelectItem value="west">West Indian (Dhokla, Poha, Seafood)</SelectItem>
                      <SelectItem value="mixed">Mixed (All regions)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget">Budget Level</Label>
                  <Select value={formData.budget} onValueChange={(v) => updateFormData("budget", v)}>
                    <SelectTrigger id="budget">
                      <SelectValue placeholder="What's your budget?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Budget-Friendly (₹100-200/day)</SelectItem>
                      <SelectItem value="medium">Moderate (₹200-400/day)</SelectItem>
                      <SelectItem value="high">Flexible (₹400+/day)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="restrictions">Dietary Restrictions (Optional)</Label>
                  <Select value={formData.dietaryRestrictions} onValueChange={(v) => updateFormData("dietaryRestrictions", v)}>
                    <SelectTrigger id="restrictions">
                      <SelectValue placeholder="Any restrictions?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="vegetarian">Vegetarian</SelectItem>
                      <SelectItem value="vegan">Vegan</SelectItem>
                      <SelectItem value="jain">Jain</SelectItem>
                      <SelectItem value="no-onion-garlic">No Onion/Garlic</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            <div className="flex gap-4 mt-8">
              {step > 1 && (
                <Button variant="outline" onClick={handleBack} className="flex-1">
                  <ChevronLeft className="mr-2" /> Back
                </Button>
              )}
              <Button onClick={handleNext} className="flex-1">
                {step === 3 ? "Generate Diet Plan" : "Next"} <ChevronRight className="ml-2" />
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
