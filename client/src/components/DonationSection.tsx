import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Globe, MapPin, ArrowRight } from "lucide-react";

interface DonationCardProps {
  region: string;
  icon: React.ReactNode;
  description: string;
  buttonText: string;
  onClick: () => void;
}

function DonationCard({ region, icon, description, buttonText, onClick }: DonationCardProps) {
  return (
    <Card className="p-8 text-center space-y-6 hover-elevate transition-all duration-300" data-testid={`card-donate-${region.toLowerCase()}`}>
      <div className="flex justify-center">
        <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          {icon}
        </div>
      </div>
      <div>
        <h3 className="text-2xl font-bold mb-2">{region}</h3>
        <p className="text-muted-foreground">{description}</p>
      </div>
      <Button 
        size="lg" 
        className="w-full rounded-full text-lg"
        onClick={onClick}
        data-testid={`button-donate-${region.toLowerCase()}`}
      >
        {buttonText} <ArrowRight className="ml-2 h-5 w-5" />
      </Button>
    </Card>
  );
}

export default function DonationSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-primary/5 to-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Make a <span className="text-primary">Difference</span> Today
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-4">
            Your support directly transforms the lives of youth facing adversity
          </p>
          <p className="text-sm font-semibold text-foreground">
            100% of your donation goes directly to youth programs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <DonationCard 
            region="USA"
            icon={<Globe className="h-10 w-10" />}
            description="Tax-deductible donations supporting global youth development"
            buttonText="Donate in USA"
            onClick={() => console.log('Donate USA clicked')}
          />
          <DonationCard 
            region="Jordan"
            icon={<MapPin className="h-10 w-10" />}
            description="Direct support for regional programs and local impact"
            buttonText="Donate in Jordan"
            onClick={() => console.log('Donate Jordan clicked')}
          />
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground italic">
            Every contribution, no matter the size, creates ripples of transformation that last for generations
          </p>
        </div>
      </div>
    </section>
  );
}
