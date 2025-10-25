import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function ApproachSection() {
  const stages = [
    {
      title: "Selection",
      description: "Rigorous identification of youth with innate leadership capabilities and potential"
    },
    {
      title: "Guidance",
      description: "Personalized mentorship and support tailored to each individual's journey"
    },
    {
      title: "Development",
      description: "Comprehensive programs building skills, resilience, and confidence"
    },
    {
      title: "Leadership",
      description: "Empowering youth to become guides and protectors in their communities"
    },
    {
      title: "Impact",
      description: "Creating lasting change that transforms regions and inspires generations"
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Our Approach to <span className="text-primary">Transformation</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A proven pathway from adversity to leadership excellence
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />
          
          <div className="space-y-12">
            {stages.map((stage, index) => (
              <div 
                key={stage.title}
                className={`flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                data-testid={`stage-${stage.title.toLowerCase()}`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <h3 className="text-2xl font-bold mb-2">{stage.title}</h3>
                  <p className="text-muted-foreground text-lg">{stage.description}</p>
                </div>
                
                <div className="relative flex-shrink-0">
                  <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl shadow-lg">
                    {index + 1}
                  </div>
                </div>
                
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <Button 
            size="lg" 
            variant="outline"
            className="text-lg px-8 py-6 rounded-full"
            data-testid="button-learn-approach"
            onClick={() => console.log('Learn more about approach')}
          >
            Learn More About Our Approach <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
