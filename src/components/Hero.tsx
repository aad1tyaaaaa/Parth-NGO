import { useEffect } from "react";
import { ArrowRight, Users, Heart, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroImage from "@/assets/hero-image.jpg";
import AnimatedBackground from "./AnimatedBackground";

const Hero = () => {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // FIX 1: Parallax Logic Update
    // We animate from 0 to -20%. Since the image is 120% height,
    // this ensures it never reveals the background color.
    gsap.to(".hero-bg-img", {
      yPercent: -20, 
      ease: "none",
      scrollTrigger: {
        trigger: "#hero",
        start: "top top", // Starts exactly when page is at the top
        end: "bottom top",
        scrub: true,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    // Added 'm-0 p-0' to ensure no browser default margins cause gaps
    <section
      id="hero"
      className="relative w-full h-screen min-h-screen flex items-center justify-center overflow-hidden bg-black m-0 p-0"
    >
      {/* Background Container */}
      {/* FIX 2: Added h-[120%] to the image so we have room to scroll without showing whitespace */}
      <div className="absolute top-0 left-0 w-full h-full z-0 hero-bg">
        <img
          src={heroImage}
          alt="Parth Organisation community work"
          className="hero-bg-img w-full h-[120%] object-cover object-center absolute top-0 left-0"
          style={{ display: "block" }}
        />
        {/* Overlay - ensuring it covers the full extended height or just the viewport */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50 z-10"></div>
      </div>

      <AnimatedBackground />

      {/* Content */}
      <div className="relative z-20 w-full h-full flex items-center justify-center pt-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in leading-tight">
              Empowering Lives,
              <span className="block text-highlight">Building Futures</span>
            </h1>

            <p className="text-xl md:text-2xl text-white/90 mb-8 animate-slide-up font-body font-light">
              Transforming underprivileged communities through education,
              healthcare, and sustainable development
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-scale-in">
              <Button
                variant="hero"
                size="lg"
                onClick={() => scrollToSection("get-involved")}
              >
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
                  <Heart
                    className="w-8 h-8 text-highlight"
                    fill="currentColor"
                  />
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
      </div>
    </section>
  );
};

export default Hero;