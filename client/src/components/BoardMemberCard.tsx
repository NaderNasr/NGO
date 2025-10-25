import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { SiLinkedin } from "react-icons/si";
import { Mail } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface BoardMemberCardProps {
  name: string;
  title: string;
  image: string;
  linkedin: string;
  email: string;
  bio: string;
  affiliations?: string[];
  index: number;
}

export default function BoardMemberCard({ 
  name, 
  title, 
  image, 
  linkedin, 
  email, 
  bio,
  affiliations,
  index 
}: BoardMemberCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      <Card className="overflow-visible hover-elevate transition-all duration-300 h-full" data-testid={`card-board-${name.toLowerCase().replace(/\s+/g, '-')}`}>
        <div className="aspect-square overflow-hidden bg-muted rounded-full mx-auto my-6 max-w-[280px]">
          <img 
            src={image} 
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-6 space-y-4">
          <div>
            <h3 className="text-2xl font-bold mb-1">{name}</h3>
            <p className="text-muted-foreground font-medium">{title}</p>
          </div>
          
          <div className="flex gap-3">
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
              data-testid={`link-linkedin-${name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <SiLinkedin className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${email}`}
              className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
              data-testid={`link-email-${name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>

          <Dialog>
            <DialogTrigger asChild>
              <Button 
                variant="outline" 
                className="w-full"
                data-testid={`button-learn-more-${name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                Learn More
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-3xl font-serif">{name}</DialogTitle>
                <p className="text-lg text-muted-foreground">{title}</p>
              </DialogHeader>
              <div className="space-y-4 text-foreground/80 leading-relaxed">
                {bio.split('\n\n').map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
                {affiliations && affiliations.length > 0 && (
                  <div className="mt-6 pt-6 border-t">
                    <p className="italic text-muted-foreground mb-3">
                      In addition to {name.split(' ')[0]}'s work with Alamine, {name.split(' ')[0]} holds key leadership roles:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      {affiliations.map((affiliation, idx) => (
                        <li key={idx}>{affiliation}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </Card>
    </motion.div>
  );
}
