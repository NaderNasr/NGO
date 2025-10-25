import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { SiLinkedin, SiInstagram } from "react-icons/si";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { label: "Mission", href: "#mission" },
    { label: "Our Approach", href: "#approach" },
    { label: "Our Board", href: "https://alamineyouth.org/our-board/", external: true },
    { label: "Stories", href: "#stories" },
    { label: "Impact", href: "#impact" }
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-lg shadow-md' : 'bg-transparent'
      }`}
      data-testid="header-main"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <h1 className="font-serif text-2xl font-bold">
              <span className={isScrolled ? 'text-primary' : 'text-white'}>Alamine</span>
              <span className={isScrolled ? 'text-foreground' : 'text-white'}> Youth</span>
            </h1>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`font-medium transition-colors hover-elevate px-3 py-2 rounded-md ${
                    isScrolled ? 'text-foreground hover:text-primary' : 'text-white hover:text-primary'
                  }`}
                  data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.label}
                </a>
              ) : (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className={`font-medium transition-colors hover-elevate px-3 py-2 rounded-md ${
                    isScrolled ? 'text-foreground hover:text-primary' : 'text-white hover:text-primary'
                  }`}
                  data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.label}
                </button>
              )
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a 
              href="https://www.linkedin.com/company/alamineorganization/" 
              target="_blank" 
              rel="noopener noreferrer"
              className={`transition-colors ${isScrolled ? 'text-foreground hover:text-primary' : 'text-white hover:text-primary'}`}
              data-testid="link-linkedin"
            >
              <SiLinkedin className="h-5 w-5" />
            </a>
            <a 
              href="https://www.instagram.com/alamineyouth" 
              target="_blank" 
              rel="noopener noreferrer"
              className={`transition-colors ${isScrolled ? 'text-foreground hover:text-primary' : 'text-white hover:text-primary'}`}
              data-testid="link-instagram"
            >
              <SiInstagram className="h-5 w-5" />
            </a>
            <Button 
              size="default"
              className="rounded-full"
              data-testid="button-donate-header"
              onClick={() => scrollToSection('#donate')}
            >
              Donate
            </Button>
          </div>

          <button
            className={`md:hidden ${isScrolled ? 'text-foreground' : 'text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-background border-t" data-testid="mobile-menu">
          <nav className="flex flex-col px-6 py-4 space-y-4">
            {navItems.map((item) => (
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-left font-medium text-foreground hover:text-primary transition-colors"
                  data-testid={`mobile-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.label}
                </a>
              ) : (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="text-left font-medium text-foreground hover:text-primary transition-colors"
                  data-testid={`mobile-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.label}
                </button>
              )
            ))}
            <div className="flex gap-4 pt-4">
              <a 
                href="https://www.linkedin.com/company/alamineorganization/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-foreground hover:text-primary"
              >
                <SiLinkedin className="h-5 w-5" />
              </a>
              <a 
                href="https://www.instagram.com/alamineyouth" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-foreground hover:text-primary"
              >
                <SiInstagram className="h-5 w-5" />
              </a>
            </div>
            <Button 
              size="default"
              className="w-full rounded-full"
              onClick={() => scrollToSection('#donate')}
            >
              Donate
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
