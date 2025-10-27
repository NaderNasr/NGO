import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Building2, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function MissionPartners() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const partnershipTypes = [
    {
      icon: Heart,
      title: "Corporate Angel Custodian",
      description: "As a Corporate Angel Custodian, your company will directly engage with students you choose to financially support. This tailored approach allows you to select youth whose majors and skills align with your talent acquisition needs and future workforce priorities.",
      details: "In addition to financial sponsorship, your organization will provide mentorship and career guidance throughout the program. By partnering with Alamine, your company creates Shared Value, investing in the development of its own future leaders, building a strong talent pipeline, and delivering measurable impact for youth, while fostering employee engagement and reinforcing its commitment to purpose-driven leadership."
    },
    {
      icon: Sparkles,
      title: "Enabling Partner",
      description: "As an Enabling Partner, your company plays a critical role in helping Alamine grow. Through in-kind contributions such as expertise, technology, or operational services, you help us strengthen our core functions and expand our capacity to serve more youth each year.",
      details: "If you are interested in becoming an Enabling Partner, we would be happy to explore how your company's strengths can help advance Alamine's mission."
    },
    {
      icon: Building2,
      title: "CSR Program Sponsorship",
      description: "Your company can sponsor specific programs, events, or partnerships that align with your social responsibility goals. Through sponsorship, you can help advance key initiatives that create positive outcomes for youth.",
      details: "These opportunities offer a meaningful way to contribute to Alamine's mission while enhancing your company's social impact profile."
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-24 bg-gradient-to-br from-primary/10 via-background to-primary/5">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              ref={heroRef}
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-8">
                <span className="text-primary">Be a Catalyst</span> in
              </h1>
              <p className="text-3xl md:text-4xl font-serif font-bold mb-8">
                Creating Hope. Unleashing Potential.
              </p>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Corporations have a unique opportunity to make a meaningful impact through strategic partnerships with Alamine. Below, discover some of the ways your company can engage with us to drive shared value and support our mission.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Angel Custodians Section */}
        <section className="py-24 bg-background">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="hover-elevate transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <Heart className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-3xl font-serif">Angel Custodians</CardTitle>
                  </div>
                  <CardDescription className="text-lg">
                    Experience the profound impact of your support by actively engaging with your beneficiary, receiving regular updates on their progress, and building personal connections through mentorship.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href="/become-an-angel">
                    <Button size="lg" className="w-full sm:w-auto" data-testid="button-become-angel">
                      Become an Angel Custodian
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Corporate Partnerships Section */}
        <section className="py-24 bg-gradient-to-b from-background to-primary/5">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
                Corporations
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                Corporations have a unique opportunity to make a meaningful impact through strategic partnerships with Alamine. Below, discover some of the ways your company can engage with us to drive shared value and support our mission.
              </p>
              <Link href="/corporations">
                <Button size="lg" data-testid="button-partner">
                  Become Our Partner
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {partnershipTypes.map((type, index) => {
                const ref = useRef(null);
                const isInView = useInView(ref, { once: true, margin: "-50px" });
                const Icon = type.icon;
                
                return (
                  <motion.div
                    key={type.title}
                    ref={ref}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                  >
                    <Card className="h-full hover-elevate transition-all duration-300">
                      <CardHeader>
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                          <Icon className="w-8 h-8 text-primary" />
                        </div>
                        <CardTitle className="text-2xl font-serif">{type.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <CardDescription className="text-base leading-relaxed">
                          {type.description}
                        </CardDescription>
                        <CardDescription className="text-base leading-relaxed">
                          {type.details}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
