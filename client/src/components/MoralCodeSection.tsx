import { Card } from "@/components/ui/card";
import { Heart, Sparkles, TrendingUp, Sprout, Flame, Users } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface MoralCodeCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
  bgColor: string;
}

function MoralCodeCard({ icon, title, description, index, bgColor }: MoralCodeCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className={`p-8 hover-elevate transition-all duration-300 h-full shimmer-on-hover group ${bgColor}`} data-testid={`card-moral-${title.toLowerCase().replace(/\s+/g, '-')}`}>
        <div className="flex flex-col items-center text-center space-y-4">
          <motion.div 
            className="h-16 w-16 rounded-full bg-white/20 dark:bg-white/10 flex items-center justify-center text-foreground"
            initial={{ scale: 0, rotate: -180 }}
            animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
            whileHover={{ scale: 1.15, rotate: 8 }}
            transition={{ duration: 0.6, delay: index * 0.1 + 0.2, type: "spring", stiffness: 200 }}
          >
            {icon}
          </motion.div>
          <h3 className="text-xl font-bold">{title}</h3>
          <p className="text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
      </Card>
    </motion.div>
  );
}

export default function MoralCodeSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const moralCodes = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Creating Hope",
      description: "Facing adversity and losing faith in their future, many of the youth we serve often abandon their education. We ignite hope, and enable them to recognize their innate potential, guiding them toward a life full of possibilities.",
      bgColor: "bg-rose-50 dark:bg-rose-950/20"
    },
    {
      icon: <Sparkles className="h-8 w-8" />,
      title: "Recognizing Potential",
      description: "We uncover and nurture hidden potential, giving young people the space and support to grow, lead, and transform their futures.",
      bgColor: "bg-amber-50 dark:bg-amber-950/20"
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Cultivating Opportunities",
      description: "We actively design and provide pathways that connect the youth we serve with the resources, experiences, and networks they need to succeed.",
      bgColor: "bg-emerald-50 dark:bg-emerald-950/20"
    },
    {
      icon: <Sprout className="h-8 w-8" />,
      title: "Nurturing Growth",
      description: "We foster an environment where the youth we serve receive ongoing encouragement and resources, allowing them to evolve, build resilience, and flourish.",
      bgColor: "bg-teal-50 dark:bg-teal-950/20"
    },
    {
      icon: <Flame className="h-8 w-8" />,
      title: "Purposeful Passion",
      description: "Driven by a deep belief in the potential of both our youth and our region, we let their resilience and promise inspire every effort. Our passion fuels our unwavering commitment to helping them thrive.",
      bgColor: "bg-orange-50 dark:bg-orange-950/20"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Fostering Engagement",
      description: "We build strong, collaborative networks with universities, corporate partners, angel custodians, and personal growth experts, creating a cohesive support system that empowers youth to reach their potential.",
      bgColor: "bg-blue-50 dark:bg-blue-950/20"
    }
  ];

  return (
    <section className="py-24 bg-card" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Our Moral Code
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            The principles that guide our mission to transform lives and build futures
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {moralCodes.map((code, index) => (
            <MoralCodeCard key={code.title} {...code} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
