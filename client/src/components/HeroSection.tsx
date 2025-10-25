import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import heroImage from "@assets/generated_images/Empowered_youth_leadership_hero_image_55f70bb0.png";

export default function HeroSection() {
  const scrollToContent = () => {
    const nextSection = document.querySelector('#mission');
    nextSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center text-white py-20">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
          Transform Adversity into a Legacy of <span className="text-primary">Leadership</span>
        </h1>
        <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-white/90 font-medium">
          Empowering underprivileged and crisis-impacted youth to unlock their extraordinary potential and lead with purpose
        </p>
        
        <div className="flex flex-wrap gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="text-lg px-8 py-6 rounded-full"
            data-testid="button-donate-hero"
            onClick={() => console.log('Donate clicked')}
          >
            Donate Now <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="text-lg px-8 py-6 rounded-full bg-white/10 backdrop-blur-lg border-white/30 text-white hover:bg-white/20"
            data-testid="button-learn-more"
            onClick={() => scrollToContent()}
          >
            Learn Our Story
          </Button>
        </div>
      </div>

      <button
        onClick={scrollToContent}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll to content"
        data-testid="button-scroll-indicator"
      >
        <ChevronDown className="h-10 w-10" />
      </button>
    </section>
  );
}
