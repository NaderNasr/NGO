import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Globe, MapPin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface DonationCardProps {
  region: string;
  icon: React.ReactNode;
  description: string;
  buttonText: string;
  onClick: () => void;
  index: number;
}

function DonationCard({ region, icon, description, buttonText, onClick, index }: DonationCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      <Card className="p-8 text-center space-y-6 hover-elevate transition-all duration-300 h-full" data-testid={`card-donate-${region.toLowerCase()}`}>
        <div className="flex justify-center">
          <motion.div 
            className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-primary"
            initial={{ scale: 0, rotate: -180 }}
            animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
            transition={{ duration: 0.6, delay: index * 0.15 + 0.2, type: "spring", stiffness: 150 }}
          >
            {icon}
          </motion.div>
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
    </motion.div>
  );
}

export default function DonationSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-gradient-to-b from-primary/5 to-background" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Make a <span className="text-primary">Difference</span> Today
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-4">
            Your support directly transforms the lives of youth facing adversity
          </p>
          <p className="text-sm font-semibold text-foreground">
            100% of your donation goes directly to youth programs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <DonationCard 
            region="USA"
            icon={<Globe className="h-10 w-10" />}
            description="Tax-deductible donations supporting global youth development"
            buttonText="Donate in USA"
            onClick={() => window.location.href = '/donate-usa'}
            index={0}
          />
          <DonationCard 
            region="Jordan"
            icon={<MapPin className="h-10 w-10" />}
            description="Direct support for regional programs and local impact"
            buttonText="Donate in Jordan"
            onClick={() => window.location.href = '/donate-jordan'}
            index={1}
          />
        </div>

        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-muted-foreground italic">
            Every contribution, no matter the size, creates ripples of transformation that last for generations
          </p>
        </motion.div>
      </div>
    </section>
  );
}
