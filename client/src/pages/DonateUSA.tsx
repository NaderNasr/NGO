import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Heart } from "lucide-react";

export default function DonateUSA() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <Heart className="w-10 h-10 text-primary" />
                </div>
              </div>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-8">
                Donate in <span className="text-primary">USA</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-4xl mx-auto mb-4">
                Tax-deductible donations supporting global youth development
              </p>
              <p className="text-lg font-semibold text-foreground">
                100% of your donation goes directly to youth programs
              </p>
            </motion.div>
          </div>
        </section>

        {/* Zeffy Form Section */}
        <section className="py-24 bg-background">
          <div className="max-w-5xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-card rounded-xl border border-card-border p-8 shadow-lg"
            >
              {/* Zeffy iframe embed will go here */}
              <div className="w-full" data-testid="zeffy-form-container">
                <iframe 
                  src="https://www.zeffy.com/embed/donation-form/YOUR_ZEFFY_FORM_ID" 
                  width="100%" 
                  height="1200" 
                  style={{ border: 'none' }}
                  title="Donation Form"
                  data-testid="zeffy-iframe"
                />
              </div>
              
              {/* Placeholder message - replace with actual Zeffy iframe */}
              <div className="text-center py-12 border-2 border-dashed border-primary/20 rounded-lg bg-primary/5">
                <Heart className="w-16 h-16 mx-auto mb-6 text-primary" />
                <h3 className="font-serif text-2xl font-bold mb-4">
                  Zeffy Form Integration
                </h3>
                <p className="text-muted-foreground max-w-2xl mx-auto mb-4">
                  To complete the setup, replace the iframe src URL in <code className="bg-muted px-2 py-1 rounded text-sm">DonateUSA.tsx</code> with your actual Zeffy donation form embed link.
                </p>
                <div className="bg-muted/50 rounded-lg p-6 max-w-3xl mx-auto mt-6 text-left">
                  <p className="font-semibold mb-3">Quick Setup Instructions:</p>
                  <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
                    <li>Log into your Zeffy account at zeffy.com</li>
                    <li>Navigate to Fundraising → Campaigns</li>
                    <li>Click "Share" on your donation form</li>
                    <li>Select "Embed on your website"</li>
                    <li>Copy the iframe src URL</li>
                    <li>Replace the placeholder URL in the code above</li>
                  </ol>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 text-center"
            >
              <p className="text-muted-foreground italic">
                Every contribution, no matter the size, creates ripples of transformation that last for generations
              </p>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
