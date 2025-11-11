import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserData } from "./DietPlanForm";
import { Coffee, Sun, Sunset, Moon, Apple, Leaf, Flame } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface DietPlanDisplayProps {
  userData: UserData;
  onReset: () => void;
}

export const DietPlanDisplay = ({ userData, onReset }: DietPlanDisplayProps) => {
  // Calculate basic metrics (simplified BMR using Mifflin-St Jeor)
  const calculateBMR = () => {
    const weight = parseFloat(userData.weight);
    const height = parseFloat(userData.height);
    const age = parseFloat(userData.age);
    
    if (userData.gender === "male") {
      return 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      return 10 * weight + 6.25 * height - 5 * age - 161;
    }
  };

  const getActivityMultiplier = () => {
    const multipliers: Record<string, number> = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      very: 1.725,
      extra: 1.9,
    };
    return multipliers[userData.activityLevel] || 1.2;
  };

  const calculateCalories = () => {
    let tdee = calculateBMR() * getActivityMultiplier();
    
    if (userData.goal === "weight-loss") tdee -= 500;
    if (userData.goal === "muscle-gain") tdee += 300;
    
    return Math.round(tdee);
  };

  const calories = calculateCalories();
  // Parse numeric weight for per-kg protein recommendation and safer macro calculation
  const weightKg = parseFloat(userData.weight as unknown as string) || 0;

  // Use protein grams per kg (goal-aware). This gives a more realistic protein target than a pure percentage.
  const proteinPerKg = userData.goal === "muscle-gain" ? 2.0 : userData.goal === "weight-loss" ? 1.8 : 1.6;
  const protein = Math.round(Math.max(0, weightKg * proteinPerKg));

  // Allocate fats as a percentage of calories, then compute grams
  const fats = Math.round(((calories * 0.25) / 9));

  // Remaining calories go to carbs
  const proteinCalories = protein * 4;
  const fatsCalories = fats * 9;
  const carbsCalories = Math.max(0, calories - proteinCalories - fatsCalories);
  const carbs = Math.round(carbsCalories / 4);

  const caloriesUnrealistic = Number.isNaN(calories) || calories > 6000 || calories < 800;

  const getMeals = () => {
    const mealsByRegion: Record<string, any> = {
      north: {
        breakfast: ["2 Parathas with curd", "Poha with peanuts", "Dalia with milk"],
        lunch: ["2 Roti + Dal + Sabzi + Salad", "Rice + Rajma + Cucumber", "Chole + 1 Roti + Raita"],
        snack: ["Roasted chana", "Handful of nuts", "Fruit (apple/banana)"],
        dinner: ["Paneer curry + 2 Roti", "Dal + Rice + Vegetables", "Chicken curry + 1 Roti (if non-veg)"],
      },
      south: {
        breakfast: ["2 Idli + Sambar + Chutney", "Dosa with potato filling", "Upma with vegetables"],
        lunch: ["Rice + Sambar + Rasam + Vegetable", "Curd rice + Pickle", "Lemon rice + Papad"],
        snack: ["Sundal (chickpeas)", "Coconut pieces", "Banana"],
        dinner: ["2 Dosa + Chutney", "Rice + Dal + Sabzi", "Aviyal + Rice"],
      },
      east: {
        breakfast: ["Luchi + Alur Dom", "Muri (puffed rice) with jaggery", "Paratha with sabzi"],
        lunch: ["Rice + Fish curry + Vegetables", "Dal + Rice + Begun Bhaja", "Egg curry + Rice"],
        snack: ["Chana mixture", "Sweet potato", "Seasonal fruits"],
        dinner: ["Rice + Chicken/Fish", "Dal + Rice + Aloo Posto", "Khichdi + Papad"],
      },
      west: {
        breakfast: ["Dhokla", "Poha with vegetables", "Thepla with curd"],
        lunch: ["Dal + Rice + Sabzi + Roti", "Kadhi + Rice", "Mixed vegetable + Roti"],
        snack: ["Khakhra with chutney", "Roasted makhana", "Fruits"],
        dinner: ["Undhiyu + Roti", "Dal + Rice + Vegetable", "Pav Bhaji (portion controlled)"],
      },
      mixed: {
        breakfast: ["Rotate: Poha/Idli/Paratha/Upma", "Oats with milk and fruits", "Dosa or Dhokla"],
        lunch: ["2 Roti + Dal + Sabzi + Salad", "Rice + Sambar/Dal + Vegetables", "Mixed thali (portion controlled)"],
        snack: ["Nuts and seeds mix", "Roasted chana or makhana", "Seasonal fruits"],
        dinner: ["Light dinner: Dal + Rice/Roti", "Soup + Sabzi + 1 Roti", "Khichdi + Raita"],
      },
    };

    return mealsByRegion[userData.region] || mealsByRegion.mixed;
  };

  const meals = getMeals();

  return (
    <section className="py-20 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Your Personalized Diet Plan</h2>
            <p className="text-muted-foreground">Based on your unique profile and goals</p>
          </div>

          {caloriesUnrealistic && (
            <Card className="p-4 mb-4 bg-yellow-50 border border-yellow-200">
              <div className="text-sm text-yellow-800">
                We detected an unusual calorie estimate ({calories}). Please double-check your inputs (height in cm, weight in kg).
              </div>
            </Card>
          )}

          <Card className="p-8 mb-8 shadow-medium bg-gradient-card">
            <h3 className="text-2xl font-semibold mb-6">Daily Nutritional Targets</h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center p-4 rounded-lg bg-primary/5">
                <Flame className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-3xl font-bold text-primary">{calories}</div>
                <div className="text-sm text-muted-foreground">Calories/day</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-accent/10">
                <Leaf className="h-8 w-8 text-accent mx-auto mb-2" />
                <div className="text-3xl font-bold text-accent">{protein}g</div>
                <div className="text-sm text-muted-foreground">Protein</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-secondary/10">
                <Apple className="h-8 w-8 text-secondary mx-auto mb-2" />
                <div className="text-3xl font-bold text-secondary">{carbs}g</div>
                <div className="text-sm text-muted-foreground">Carbs</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-muted">
                <Coffee className="h-8 w-8 text-foreground mx-auto mb-2" />
                <div className="text-3xl font-bold">{fats}g</div>
                <div className="text-sm text-muted-foreground">Fats</div>
              </div>
            </div>
          </Card>

          <div className="space-y-6">
            <MealCard 
              icon={<Coffee className="h-6 w-6" />}
              title="Breakfast"
              time="7:00 - 9:00 AM"
              meals={meals.breakfast}
              color="primary"
            />
            <MealCard 
              icon={<Sun className="h-6 w-6" />}
              title="Lunch"
              time="12:00 - 2:00 PM"
              meals={meals.lunch}
              color="secondary"
            />
            <MealCard 
              icon={<Sunset className="h-6 w-6" />}
              title="Evening Snack"
              time="4:00 - 5:00 PM"
              meals={meals.snack}
              color="accent"
            />
            <MealCard 
              icon={<Moon className="h-6 w-6" />}
              title="Dinner"
              time="7:00 - 9:00 PM"
              meals={meals.dinner}
              color="primary"
            />
          </div>

          <Card className="p-6 mt-8 bg-accent/5 border-accent/20">
            <h4 className="font-semibold mb-3">Important Tips:</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Drink at least 8-10 glasses of water daily</li>
              <li>• Sleep {userData.sleepHours} hours for optimal recovery</li>
              <li>• Adjust portions based on your hunger and energy levels</li>
              <li>• These are affordable, locally available ingredients</li>
              <li>• Consistency matters more than perfection</li>
            </ul>
          </Card>

          <div className="mt-8 text-center">
            <Button onClick={onReset} variant="outline" size="lg">
              Create Another Plan
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

interface MealCardProps {
  icon: React.ReactNode;
  title: string;
  time: string;
  meals: string[];
  color: "primary" | "secondary" | "accent";
}

const MealCard = ({ icon, title, time, meals, color }: MealCardProps) => {
  const colorClasses = {
    primary: "bg-primary/10 text-primary border-primary/20",
    secondary: "bg-secondary/10 text-secondary border-secondary/20",
    accent: "bg-accent/10 text-accent border-accent/20",
  };

  return (
    <Card className={`p-6 shadow-soft hover:shadow-medium transition-all ${colorClasses[color]}`}>
      <div className="flex items-center gap-4 mb-4">
        <div className={`p-3 rounded-lg bg-background`}>
          {icon}
        </div>
        <div>
          <h3 className="text-xl font-semibold">{title}</h3>
          <p className="text-sm opacity-75">{time}</p>
        </div>
      </div>
      <div className="space-y-2">
        {meals.map((meal, idx) => (
          <Badge key={idx} variant="secondary" className="mr-2 mb-2">
            {meal}
          </Badge>
        ))}
      </div>
    </Card>
  );
};
