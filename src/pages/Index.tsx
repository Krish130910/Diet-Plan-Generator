import { useState } from "react";
import { Hero } from "@/components/Hero";
import { EducationSection } from "@/components/EducationSection";
import { DietPlanForm, UserData } from "@/components/DietPlanForm";
import { DietPlanDisplay } from "@/components/DietPlanDisplay";

const Index = () => {
  const [showForm, setShowForm] = useState(false);
  const [dietPlan, setDietPlan] = useState<UserData | null>(null);

  const handleGetStarted = () => {
    setShowForm(true);
    setTimeout(() => {
      document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleFormSubmit = (data: UserData) => {
    setDietPlan(data);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  const handleReset = () => {
    setDietPlan(null);
    setShowForm(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (dietPlan) {
    return <DietPlanDisplay userData={dietPlan} onReset={handleReset} />;
  }

  return (
    <div className="min-h-screen">
      <Hero onGetStarted={handleGetStarted} />
      <EducationSection />
      {showForm && <DietPlanForm onSubmit={handleFormSubmit} />}
    </div>
  );
};

export default Index;
