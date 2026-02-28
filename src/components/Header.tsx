import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  const navigate = useNavigate();

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsMenuOpen(false);
    }
  };

  const handleNavClick = (path: string, id?: string) => {
    navigate(path);
    if (id) {
      setTimeout(() => scrollToSection(id), 100);
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-soft">
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between h-24">
          {/* Logo */}
          <Link to="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <img
                src="/logo.png"
                alt="Parth Organisation Logo"
                className="h-16 w-auto"
              />
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl text-foreground leading-none">Parth</span>
                <span className="text-xs text-muted-foreground">Organisation</span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <button onClick={() => handleNavClick('/', 'about')} className="text-foreground hover:text-primary transition-smooth">
              About
            </button>
            <button onClick={() => handleNavClick('/', 'programs')} className="text-foreground hover:text-primary transition-smooth">
              Programs
            </button>
            <button onClick={() => handleNavClick('/', 'impact')} className="text-foreground hover:text-primary transition-smooth">
              Impact
            </button>
            <button onClick={() => handleNavClick('/', 'stories')} className="text-foreground hover:text-primary transition-smooth">
              Stories
            </button>
            <button onClick={() => handleNavClick('/', 'get-involved')} className="text-foreground hover:text-primary transition-smooth">
              Get Involved
            </button>
          </div>

          {/* CTA Buttons and Theme Toggle */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/login">
              <Button variant="outline" size="default">
                Member Login
              </Button>
            </Link>
            <Link to="/volunteer">
              <Button variant="outline" size="default">
                Volunteer
              </Button>
            </Link>
            <Link to="/donate">
              <Button variant="hero" size="default">
                Donate Now
              </Button>
            </Link>
            <button
              onClick={toggleTheme}
              className="p-2 text-foreground hover:text-primary transition-smooth"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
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
                onClick={() => handleNavClick('/', 'about')}
                className="text-left py-2 text-foreground hover:text-primary transition-smooth block"
              >
                About
              </button>
              <button
                onClick={() => handleNavClick('/', 'programs')}
                className="text-left py-2 text-foreground hover:text-primary transition-smooth block"
              >
                Programs
              </button>
              <button
                onClick={() => handleNavClick('/', 'impact')}
                className="text-left py-2 text-foreground hover:text-primary transition-smooth block"
              >
                Impact
              </button>
              <button
                onClick={() => handleNavClick('/', 'stories')}
                className="text-left py-2 text-foreground hover:text-primary transition-smooth block"
              >
                Stories
              </button>
              <button
                onClick={() => handleNavClick('/', 'get-involved')}
                className="text-left py-2 text-foreground hover:text-primary transition-smooth block"
              >
                Get Involved
              </button>
              <button
                onClick={toggleTheme}
                className="text-left py-2 text-foreground hover:text-primary transition-smooth block"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
              </button>
              <div className="flex flex-col gap-3 pt-4">
                <Link to="/volunteer">
                  <Button variant="outline" size="default" className="w-full">
                    Volunteer
                  </Button>
                </Link>
                <Link to="/donate">
                  <Button variant="hero" size="default" className="w-full">
                    Donate Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
