import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import missionImage from "@assets/generated_images/Youth_transformation_portrait_9d2ea5c9.png";

export default function MissionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="mission" className="py-24 bg-background" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              We Believe in the <span className="text-primary">Extraordinary Potential</span> of Our Youth
            </h2>
            <motion.div 
              className="space-y-4 text-lg text-foreground/80 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <p>
                Crisis and adversity can make dreams feel out of reach, but we work tirelessly to uncover the hidden potential in <strong className="text-foreground">underprivileged</strong> and <strong className="text-foreground">crisis-impacted</strong> youth.
              </p>
              <p>
                We carefully select individuals with <strong className="text-foreground">innate leadership</strong> capabilities through a rigorous selection process, provide guidance, and fuel the ambition of young leaders who can transform their region.
              </p>
              <p className="text-base italic text-muted-foreground border-l-4 border-primary pl-4 mt-6">
                The Arabic word "alamine" embodies the highest virtues of <strong>honesty, loyalty</strong>, and <strong>dependability</strong>. These individuals are pillars of moral strength, serving as <strong>guides</strong> and <strong>protectors</strong> in times of crisis.
              </p>
            </motion.div>
          </motion.div>
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <img 
              src={missionImage} 
              alt="Empowered youth focused on education" 
              className="rounded-2xl shadow-xl w-full"
              data-testid="img-mission"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
