import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, GraduationCap, Building2, Heart, UserCheck, Sparkles } from "lucide-react";
import { Link } from "wouter";

function SectionTitle({ children }: { children: React.ReactNode }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  return (
    <motion.h2
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6 }}
      className="font-serif text-4xl md:text-5xl font-bold text-center mb-16"
    >
      {children}
    </motion.h2>
  );
}

export default function OurApproach() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const howWeDoIt = [
    {
      title: "Selection",
      description: "Through a rigorous process that includes comprehensive interviews and assessments, we carefully identify and select individuals with innate leadership potential from underprivileged and crisis-impacted youth populations.",
      icon: UserCheck
    },
    {
      title: "Growth Network",
      description: "By partnering with educational institutions, mentors, corporations, and personal growth experts, we create pathways that equip and empower youth to lead and inspire others.",
      icon: Users
    },
    {
      title: "Impact",
      description: "Our impact reaches beyond individual success. We equip young leaders with the skills, resilience, and purpose to drive change. As they inspire others, create solutions, and spark opportunity, their growth fuels a ripple effect, strengthening communities, accelerating progress, and shaping a new generation of changemakers redefining the future.",
      icon: Sparkles
    }
  ];

  const partners = [
    {
      title: "Angel Custodians",
      description: "As an Angel Custodian, you are at the heart of Alamine's mission. You will personally select the student you wish to support with financial sponsorship, mentorship, encouragement, and guidance. Through this close relationship, you will witness the profound impact of your contribution first-hand.",
      link: "/become-an-angel",
      linkText: "Become an Angel",
      icon: Heart
    },
    {
      title: "Educational Institutions",
      description: "We partner with local universities renowned for their dedication to shaping influential leaders of tomorrow. These institutions graduate individuals who are highly sought after and at the forefront of innovation and positive change.",
      link: "/mission-partners",
      linkText: "Explore How",
      icon: GraduationCap
    },
    {
      title: "Corporations",
      description: "Our corporate partners go beyond traditional CSR efforts. They sponsor programs and actively contribute to shaping pathways for job placements and future career success, offering hands-on guidance and a clear route to leadership readiness.",
      link: "/corporations",
      linkText: "Collaborate with Us",
      icon: Building2
    }
  ];

  const differentiators = [
    {
      title: "Unleashing Potential",
      description: "Alamine uses scientific methods to assess innate leadership capabilities beyond traditional merit-based criteria, identifying youth with exceptional potential."
    },
    {
      title: "Technical Degrees",
      description: "We focus on technical degrees that provide students with the specialized skills most in demand, accelerating employment and financial independence."
    },
    {
      title: "Personal Engagement",
      description: "The Angel Custodian model enables individuals and corporations to personally select and mentor youth, fostering direct and meaningful engagement."
    },
    {
      title: "Holistic Journey",
      description: "We combine education, personal growth, and career readiness in an integrated approach to empower youth to lead impactful lives."
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-32 bg-gradient-to-br from-primary/10 via-background to-primary/5">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              ref={heroRef}
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-8">
                Our <span className="text-primary">Approach</span>
              </h1>
              <p className="text-2xl md:text-3xl text-muted-foreground leading-relaxed max-w-4xl mx-auto">
                <span className="font-semibold text-foreground">We believe</span> that even in the face of adversity, the future <span className="font-bold text-primary">belongs</span> to those with vision and courage
              </p>
            </motion.div>
          </div>
        </section>

        {/* How We Do It */}
        <section className="py-24 bg-background">
          <div className="max-w-6xl mx-auto px-6">
            <SectionTitle>How We Do It</SectionTitle>
            <div className="grid md:grid-cols-3 gap-8">
              {howWeDoIt.map((item, index) => {
                const ref = useRef(null);
                const isInView = useInView(ref, { once: true, margin: "-50px" });
                const Icon = item.icon;
                
                return (
                  <motion.div
                    key={item.title}
                    ref={ref}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                  >
                    <Card className="h-full hover-elevate transition-all duration-300" data-testid={`card-how-${item.title.toLowerCase()}`}>
                      <CardHeader>
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                          <Icon className="w-8 h-8 text-primary" />
                        </div>
                        <CardTitle className="text-2xl font-serif">{item.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-base leading-relaxed">
                          {item.description}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Student Journey */}
        <section className="py-24 bg-gradient-to-b from-background to-primary/5">
          <div className="max-w-6xl mx-auto px-6">
            <SectionTitle>Student Journey</SectionTitle>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="rounded-xl overflow-hidden shadow-2xl"
            >
              <img 
                src="https://alamineyouth.org/wp-content/uploads/2025/06/Picture1-1-2048x717.png" 
                alt="Student Journey Flow"
                className="w-full"
              />
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center text-lg text-muted-foreground mt-12 max-w-4xl mx-auto"
            >
              We are proud to work with a growing network of visionary partners, angel custodians, corporations, universities, and enablers who share our commitment to empowering the next generation of leaders in the Levant.
            </motion.p>
          </div>
        </section>

        {/* Partners */}
        <section className="py-24 bg-background">
          <div className="max-w-6xl mx-auto px-6">
            <SectionTitle>Our Partners</SectionTitle>
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {partners.map((partner, index) => {
                const ref = useRef(null);
                const isInView = useInView(ref, { once: true, margin: "-50px" });
                const Icon = partner.icon;
                
                return (
                  <motion.div
                    key={partner.title}
                    ref={ref}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                  >
                    <Card className="h-full flex flex-col hover-elevate transition-all duration-300" data-testid={`card-partner-${partner.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      <CardHeader>
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                          <Icon className="w-8 h-8 text-primary" />
                        </div>
                        <CardTitle className="text-2xl font-serif">{partner.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="flex-1 flex flex-col justify-between">
                        <CardDescription className="text-base leading-relaxed mb-6">
                          {partner.description}
                        </CardDescription>
                        <Link href={partner.link}>
                          <Button variant="outline" className="w-full group" data-testid={`button-${partner.linkText.toLowerCase().replace(/\s+/g, '-')}`}>
                            {partner.linkText}
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            {/* Additional Partner Types */}
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Personal Growth Experts",
                  description: "We collaborate with mental health professionals, mindfulness teachers, coaches, and skills trainers to equip youth with emotional and mental resilience."
                },
                {
                  title: "Community Partners",
                  description: "We partner with community organizations to create opportunities for students to give back while discovering exceptional individuals."
                },
                {
                  title: "Memberships",
                  description: "Support our work without committing to a specific youth's full journey. Your contribution helps us secure additional funding based on student needs."
                }
              ].map((item, index) => {
                const ref = useRef(null);
                const isInView = useInView(ref, { once: true, margin: "-50px" });
                
                return (
                  <motion.div
                    key={item.title}
                    ref={ref}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                  >
                    <Card className="h-full hover-elevate transition-all duration-300" data-testid={`card-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      <CardHeader>
                        <CardTitle className="text-xl font-serif">{item.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-base leading-relaxed">
                          {item.description}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* What Sets Us Apart */}
        <section className="py-24 bg-gradient-to-b from-background to-primary/5">
          <div className="max-w-6xl mx-auto px-6">
            <SectionTitle>What Sets Us Apart</SectionTitle>
            <div className="grid md:grid-cols-2 gap-8">
              {differentiators.map((item, index) => {
                const ref = useRef(null);
                const isInView = useInView(ref, { once: true, margin: "-50px" });
                
                return (
                  <motion.div
                    key={item.title}
                    ref={ref}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="hover-elevate transition-all duration-300" data-testid={`card-differentiator-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      <CardHeader>
                        <CardTitle className="text-2xl font-serif">{item.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-base leading-relaxed">
                          {item.description}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-background">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
                Join Us in Making a Difference
              </h2>
              <p className="text-xl text-muted-foreground mb-12">
                Partner with us to unleash the leadership potential of crisis-impacted youth
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/#donate">
                  <Button size="lg" className="text-lg px-8" data-testid="button-donate-cta">
                    Support Our Mission
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/contact-us">
                  <Button size="lg" variant="outline" className="text-lg px-8" data-testid="button-contact-cta">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
