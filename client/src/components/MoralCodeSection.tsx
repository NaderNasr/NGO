import { Card } from "@/components/ui/card";
import { Heart, Sparkles, TrendingUp, Sprout, Flame, Users } from "lucide-react";

interface MoralCodeCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function MoralCodeCard({ icon, title, description }: MoralCodeCardProps) {
  return (
    <Card className="p-8 hover-elevate transition-all duration-300" data-testid={`card-moral-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          {icon}
        </div>
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </Card>
  );
}

export default function MoralCodeSection() {
  const moralCodes = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Creating Hope",
      description: "Facing adversity and losing faith in their future, many of the youth we serve often abandon their education. We ignite hope, and enable them to recognize their innate potential, guiding them toward a life full of possibilities."
    },
    {
      icon: <Sparkles className="h-8 w-8" />,
      title: "Recognizing Potential",
      description: "We uncover and nurture hidden potential, giving young people the space and support to grow, lead, and transform their futures."
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Cultivating Opportunities",
      description: "We actively design and provide pathways that connect the youth we serve with the resources, experiences, and networks they need to succeed."
    },
    {
      icon: <Sprout className="h-8 w-8" />,
      title: "Nurturing Growth",
      description: "We foster an environment where the youth we serve receive ongoing encouragement and resources, allowing them to evolve, build resilience, and flourish."
    },
    {
      icon: <Flame className="h-8 w-8" />,
      title: "Purposeful Passion",
      description: "Driven by a deep belief in the potential of both our youth and our region, we let their resilience and promise inspire every effort. Our passion fuels our unwavering commitment to helping them thrive."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Fostering Engagement",
      description: "We build strong, collaborative networks with universities, corporate partners, angel custodians, and personal growth experts, creating a cohesive support system that empowers youth to reach their potential."
    }
  ];

  return (
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Our Moral Code
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            The principles that guide our mission to transform lives and build futures
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {moralCodes.map((code) => (
            <MoralCodeCard key={code.title} {...code} />
          ))}
        </div>
      </div>
    </section>
  );
}
