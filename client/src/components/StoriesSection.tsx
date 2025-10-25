import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Quote } from "lucide-react";
import storyImage from "@assets/generated_images/Youth_leadership_portrait_1ff69408.png";

interface StoryCardProps {
  image: string;
  quote: string;
  name: string;
  program: string;
}

function StoryCard({ image, quote, name, program }: StoryCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-300" data-testid={`card-story-${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="aspect-square overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6">
        <Quote className="h-8 w-8 text-primary/30 mb-4" />
        <p className="text-lg text-foreground/80 italic mb-4 leading-relaxed">
          "{quote}"
        </p>
        <div>
          <p className="font-semibold text-lg">{name}</p>
          <p className="text-sm text-muted-foreground">{program}</p>
        </div>
      </div>
    </Card>
  );
}

export default function StoriesSection() {
  const stories = [
    {
      image: storyImage,
      quote: "Alamine Youth didn't just give me education—they gave me hope and showed me I could lead despite everything I've been through.",
      name: "Ahmed M.",
      program: "Leadership Program 2024"
    },
    {
      image: storyImage,
      quote: "The guidance and support I received transformed not just my future, but my entire perspective on what's possible.",
      name: "Layla K.",
      program: "Mentorship Program 2023"
    },
    {
      image: storyImage,
      quote: "I went from feeling forgotten to becoming a leader in my community. This program changes lives.",
      name: "Omar R.",
      program: "Development Track 2024"
    }
  ];

  return (
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Stories of <span className="text-primary">Transformation</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real voices from youth who turned adversity into achievement
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {stories.map((story) => (
            <StoryCard key={story.name} {...story} />
          ))}
        </div>

        <div className="text-center">
          <Button 
            variant="outline" 
            size="lg"
            className="rounded-full px-8"
            data-testid="button-more-stories"
            onClick={() => console.log('View more stories')}
          >
            Read More Stories
          </Button>
        </div>
      </div>
    </section>
  );
}
