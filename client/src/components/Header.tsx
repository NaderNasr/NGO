import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { SiLinkedin, SiInstagram } from "react-icons/si";
import { useLocation } from "wouter";
import logoImage from "@assets/Rectangle 3_1761552525029.png";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    if (href.startsWith("#")) {
      // If we're not on the home page, navigate to home first
      if (window.location.pathname !== "/") {
        setLocation("/" + href);
      } else {
        const element = document.querySelector(href);
        element?.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // Navigate to page and scroll to top
      setLocation(href);
      window.scrollTo(0, 0);
    }
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { label: "Mission", href: "#mission" },
    { label: "Our Approach", href: "#approach" },
    { label: "Our Board", href: "/our-board" },
    { label: "Stories", href: "#stories" },
    { label: "Impact", href: "#impact" },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg shadow-md transition-all duration-300"
      data-testid="header-main"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => handleNavClick("/")}
            className="flex items-center gap-2"
            data-testid="button-logo"
          >
            <img
              src={logoImage}
              alt="Alamine Youth"
              className="h-12 w-auto object-contain"
              data-testid="img-logo"
            />
          </button>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className="font-medium transition-colors hover-elevate px-3 py-2 rounded-md text-foreground hover:text-primary"
                data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://www.linkedin.com/company/alamineorganization/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors text-foreground hover:text-primary"
              data-testid="link-linkedin"
            >
              <SiLinkedin className="h-5 w-5" />
            </a>
            <a
              href="https://www.instagram.com/alamineyouth"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors text-foreground hover:text-primary"
              data-testid="link-instagram"
            >
              <SiInstagram className="h-5 w-5" />
            </a>
            <Button
              size="default"
              variant="outline"
              className="rounded-full"
              data-testid="button-contact-header"
              onClick={() => handleNavClick("/contact-us")}
            >
              Contact Us
            </Button>
            <Button
              size="default"
              className="rounded-full shimmer"
              data-testid="button-donate-header"
              onClick={() => handleNavClick("#donate")}
            >
              Donate
            </Button>
          </div>

          <button
            className="md:hidden text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div
          className="md:hidden bg-background border-t"
          data-testid="mobile-menu"
        >
          <nav className="flex flex-col px-6 py-4 space-y-4">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className="text-left font-medium text-foreground hover:text-primary transition-colors"
                data-testid={`mobile-nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {item.label}
              </button>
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
              variant="outline"
              className="w-full rounded-full"
              onClick={() => handleNavClick("/contact-us")}
            >
              Contact Us
            </Button>
            <Button
              size="default"
              className="w-full rounded-full shimmer"
              onClick={() => handleNavClick("#donate")}
            >
              Donate
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
