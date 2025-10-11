import { ArrowRight, Users, Heart, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img src={heroImage} alt="Parth Organisation community work" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/50"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in leading-tight">
            Empowering Lives,
            <span className="block text-highlight">Building Futures</span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-8 animate-slide-up font-body font-light">
            Transforming underprivileged communities through education, healthcare, and sustainable development
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-scale-in">
            <Button variant="hero" size="lg" onClick={() => scrollToSection("get-involved")}>
              Support Our Mission
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20 hover:text-white"
              onClick={() => scrollToSection("get-involved")}
            >
              Become a Volunteer
            </Button>
          </div>

          {/* Impact Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 animate-fade-in">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-8 h-8 text-highlight" />
                <span className="text-3xl font-bold text-white">10,000+</span>
              </div>
              <p className="text-white/80 font-body">Lives Touched</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="flex items-center gap-3 mb-2">
                <Heart className="w-8 h-8 text-highlight" fill="currentColor" />
                <span className="text-3xl font-bold text-white">50+</span>
              </div>
              <p className="text-white/80 font-body">Communities Served</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="flex items-center gap-3 mb-2">
                <Target className="w-8 h-8 text-highlight" />
                <span className="text-3xl font-bold text-white">100%</span>
              </div>
              <p className="text-white/80 font-body">Dedicated to Change</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button
          onClick={() => scrollToSection("about")}
          className="w-8 h-12 rounded-full border-2 border-white/50 flex items-start justify-center p-2"
          aria-label="Scroll to content"
        >
          <div className="w-1 h-3 bg-white/50 rounded-full"></div>
        </button>
      </div>
    </section>
  );
};

export default Hero;
