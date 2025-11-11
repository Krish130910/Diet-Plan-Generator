import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-food.jpg";

interface HeroProps {
  onGetStarted: () => void;
}

export const Hero = ({ onGetStarted }: HeroProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.4)',
        }}
      />
      
      <div className="container relative z-10 px-4 py-20 mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white animate-fade-in">
          Your Personalized Indian
          <span className="block bg-gradient-accent bg-clip-text text-transparent mt-2">
            Diet Plan Generator
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
          Get customized meal plans based on your body metrics, lifestyle, and regional food preferences. 
          Affordable, authentic, and designed for real results.
        </p>
        
        <Button 
          variant="hero" 
          size="lg"
          onClick={onGetStarted}
          className="text-lg px-8 py-6 h-auto"
        >
          Start Your Journey <ArrowRight className="ml-2" />
        </Button>
      </div>
    </section>
  );
};
