import { SiLinkedin, SiInstagram } from "react-icons/si";
import { Mail } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-card border-t" data-testid="footer-main">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">
              <span className="text-primary">Alamine</span> Youth
            </h3>
            <p className="text-muted-foreground mb-4">
              Transforming adversity into a legacy of leadership through empowerment and opportunity.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('#mission')}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="footer-link-mission"
                >
                  Our Mission
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('#approach')}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="footer-link-approach"
                >
                  Our Approach
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('#stories')}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="footer-link-stories"
                >
                  Success Stories
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Get Involved</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('#donate')}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="footer-link-donate"
                >
                  Donate Now
                </button>
              </li>
              <li>
                <button 
                  onClick={() => console.log('Volunteer clicked')}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="footer-link-volunteer"
                >
                  Volunteer
                </button>
              </li>
              <li>
                <button 
                  onClick={() => console.log('Partner clicked')}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="footer-link-partner"
                >
                  Become a Partner
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect With Us</h4>
            <div className="flex gap-4 mb-4">
              <a 
                href="https://www.linkedin.com/company/alamineorganization/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                data-testid="footer-social-linkedin"
              >
                <SiLinkedin className="h-5 w-5" />
              </a>
              <a 
                href="https://www.instagram.com/alamineyouth" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                data-testid="footer-social-instagram"
              >
                <SiInstagram className="h-5 w-5" />
              </a>
              <a 
                href="mailto:contact@alamineyouth.org"
                className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                data-testid="footer-social-email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t pt-8 text-center text-sm text-muted-foreground">
          <div className="mb-4 flex gap-6 justify-center">
            <Link href="/terms-of-use" className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-terms">
              Terms of Use
            </Link>
            <span className="text-muted-foreground/40">|</span>
            <Link href="/privacy-notice" className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-privacy">
              Privacy Notice
            </Link>
          </div>
          <p>&copy; {new Date().getFullYear()} Alamine Organization Inc., a 501(c)(3) tax-exempt organization.</p>
        </div>
      </div>
    </footer>
  );
}
