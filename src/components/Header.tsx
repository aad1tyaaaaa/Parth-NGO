import { useState } from "react";
import { Menu, X, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-soft">
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection("hero")}>
            <div className="w-10 h-10 rounded-full gradient-hero flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" fill="white" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-xl text-foreground leading-none">Parth</span>
              <span className="text-xs text-muted-foreground">Organisation</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <button onClick={() => scrollToSection("about")} className="text-foreground hover:text-primary transition-smooth">
              About
            </button>
            <button onClick={() => scrollToSection("programs")} className="text-foreground hover:text-primary transition-smooth">
              Programs
            </button>
            <button onClick={() => scrollToSection("impact")} className="text-foreground hover:text-primary transition-smooth">
              Impact
            </button>
            <button onClick={() => scrollToSection("stories")} className="text-foreground hover:text-primary transition-smooth">
              Stories
            </button>
            <button onClick={() => scrollToSection("get-involved")} className="text-foreground hover:text-primary transition-smooth">
              Get Involved
            </button>
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Button variant="outline" size="default" onClick={() => scrollToSection("get-involved")}>
              Volunteer
            </Button>
            <Button variant="hero" size="default" onClick={() => scrollToSection("get-involved")}>
              Donate Now
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-foreground hover:text-primary transition-smooth"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden pb-6 animate-fade-in">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("about")}
                className="text-left py-2 text-foreground hover:text-primary transition-smooth"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("programs")}
                className="text-left py-2 text-foreground hover:text-primary transition-smooth"
              >
                Programs
              </button>
              <button
                onClick={() => scrollToSection("impact")}
                className="text-left py-2 text-foreground hover:text-primary transition-smooth"
              >
                Impact
              </button>
              <button
                onClick={() => scrollToSection("stories")}
                className="text-left py-2 text-foreground hover:text-primary transition-smooth"
              >
                Stories
              </button>
              <button
                onClick={() => scrollToSection("get-involved")}
                className="text-left py-2 text-foreground hover:text-primary transition-smooth"
              >
                Get Involved
              </button>
              <div className="flex flex-col gap-3 pt-4">
                <Button variant="outline" size="default" onClick={() => scrollToSection("get-involved")} className="w-full">
                  Volunteer
                </Button>
                <Button variant="hero" size="default" onClick={() => scrollToSection("get-involved")} className="w-full">
                  Donate Now
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
