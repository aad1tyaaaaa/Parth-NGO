import React, { useEffect, useRef } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Users, Building, GraduationCap, Heart, ArrowRight, CheckCircle, FileText, Calendar, Sparkles, LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// --- Types ---
interface VolunteerType {
  icon: LucideIcon;
  title: string;
  description: string;
  benefits: string[];
  cta: string;
  gradient: string;
  accent: string;
}

// --- Data ---
const VOLUNTEER_TYPES: VolunteerType[] = [
  {
    icon: Users,
    title: "Individual Impact",
    description: "Contribute your time and skills. Whether you have a few hours a week or can commit more, your involvement creates real ripples of change.",
    benefits: ["Flexible scheduling", "Skill-based roles", "Direct community impact", "Networking"],
    cta: "Apply as Individual",
    gradient: "from-blue-500 to-indigo-600",
    accent: "text-blue-400"
  },
  {
    icon: Building,
    title: "Corporate CSR",
    description: "Partner with us through corporate volunteering. Bring your team's expertise to support our initiatives while building social responsibility.",
    benefits: ["Team-building events", "CSR accreditation", "Employee morale boost", "Custom programs"],
    cta: "Partner With Us",
    gradient: "from-emerald-500 to-teal-600",
    accent: "text-emerald-400"
  },
  {
    icon: GraduationCap,
    title: "Student Leadership",
    description: "Join our student programs to gain valuable experience, build your resume, and make a positive impact while studying.",
    benefits: ["Resume building", "Leadership experience", "Academic credits", "Mentorship"],
    cta: "Join Student Program",
    gradient: "from-amber-500 to-orange-600",
    accent: "text-amber-400"
  },
];

const STEPS = [
  { icon: Users, title: "Choose Your Path", desc: "Select the volunteering type that matches your skills." },
  { icon: FileText, title: "Apply Online", desc: "Fill out our simple application form with your details." },
  { icon: Calendar, title: "Attend Orientation", desc: "Join a session to learn about our programs and culture." },
  { icon: Heart, title: "Start Impacting", desc: "Begin your journey and make a real difference." },
];

// --- Sub-Component: 3D Volunteer Card ---
const VolunteerCard = ({ type }: { type: VolunteerType; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const xTo = useRef<gsap.QuickToFunc>();
  const yTo = useRef<gsap.QuickToFunc>();

  useEffect(() => {
    if (!cardRef.current) return;
    xTo.current = gsap.quickTo(cardRef.current, "rotateY", { duration: 0.4, ease: "power3.out" });
    yTo.current = gsap.quickTo(cardRef.current, "rotateX", { duration: 0.4, ease: "power3.out" });
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    xTo.current?.((x / rect.width) * 10);
    yTo.current?.((y / rect.height) * -10);
  };

  const handleMouseLeave = () => {
    xTo.current?.(0);
    yTo.current?.(0);
  };

  return (
    <div className="perspective-1000 h-full">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative h-full bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-slate-600 transition-colors duration-500 transform-style-3d will-change-transform overflow-hidden"
      >
        {/* Glow */}
        <div className={`absolute -top-20 -right-20 w-48 h-48 bg-gradient-to-br ${type.gradient} blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none`} />

        <div className="relative z-10 flex flex-col h-full">
          {/* Header */}
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br ${type.gradient} shadow-lg mb-6 group-hover:scale-110 transition-transform duration-500`}>
            <type.icon className="w-8 h-8 text-white" />
          </div>

          <h3 className="text-2xl font-bold text-white mb-4">{type.title}</h3>
          <p className="text-slate-400 mb-8 leading-relaxed flex-grow">{type.description}</p>

          {/* Benefits List */}
          <ul className="space-y-3 mb-8">
            {type.benefits.map((benefit, idx) => (
              <li key={idx} className="flex items-center gap-3">
                <CheckCircle className={`w-5 h-5 ${type.accent}`} />
                <span className="text-sm text-slate-300">{benefit}</span>
              </li>
            ))}
          </ul>

          <Button className={`w-full bg-gradient-to-r ${type.gradient} text-white hover:opacity-90 border-0`}>
            {type.cta} <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};

// --- Main Page Component ---
const Volunteer = () => {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Reveal
      gsap.from(".hero-reveal", {
        y: 60,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out"
      });

      // Cards Stagger
      gsap.from(".volunteer-card", {
        y: 100,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: ".cards-grid", start: "top 80%" }
      });

      // Steps Timeline
      gsap.from(".step-item", {
        x: -50,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: ".steps-container", start: "top 75%" }
      });

    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-slate-950 text-slate-200">
      <Header />
      
      <main>
        {/* --- Hero Section --- */}
        <section className="relative pt-48 pb-32 overflow-hidden">
          {/* Background FX */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-blue-900/10 blur-[150px] pointer-events-none" />

          <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
            <div className="hero-reveal inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 mb-8">
               <Sparkles className="w-4 h-4 text-amber-400" />
               <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">Join the Force</span>
            </div>

            <h1 className="hero-reveal text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight leading-[1.1]">
              Become a <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">Changemaker</span>
            </h1>
            
            <p className="hero-reveal text-xl text-slate-400 mb-10 leading-relaxed max-w-2xl mx-auto">
              Contribute your time, skills, and passion to make a difference. 
              Together, we can build a future where no one is left behind.
            </p>
            
            <div className="hero-reveal">
               <Button size="lg" className="h-14 px-8 rounded-full bg-white text-slate-950 hover:bg-slate-200 text-lg font-bold">
                 Start Volunteering Today
               </Button>
            </div>
          </div>
        </section>

        {/* --- Volunteer Types (3D Cards) --- */}
        <section className="py-24 relative">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Choose Your Path</h2>
              <p className="text-slate-400">Select the volunteering type that fits your lifestyle.</p>
            </div>

            <div className="cards-grid grid grid-cols-1 md:grid-cols-3 gap-8">
              {VOLUNTEER_TYPES.map((type, idx) => (
                <div key={idx} className="volunteer-card h-full">
                  <VolunteerCard type={type} index={idx} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- How It Works (Timeline) --- */}
        <section className="py-24 bg-slate-900/30 border-y border-white/5 relative">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How to Join</h2>
              <p className="text-slate-400">Follow these simple steps to start your journey.</p>
            </div>

            <div className="steps-container grid grid-cols-1 md:grid-cols-4 gap-8 relative">
              {/* Connector Line (Desktop) */}
              <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-slate-700 to-transparent z-0" />

              {STEPS.map((step, idx) => (
                <div key={idx} className="step-item relative z-10 text-center">
                  <div className="w-24 h-24 mx-auto bg-slate-950 border-4 border-slate-900 rounded-full flex items-center justify-center mb-6 shadow-xl relative">
                    <span className="absolute top-0 right-0 w-6 h-6 bg-amber-500 rounded-full text-xs font-bold text-slate-950 flex items-center justify-center border-2 border-slate-950">
                      {idx + 1}
                    </span>
                    <step.icon className="w-10 h-10 text-slate-300" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-400 px-4">{step.desc}</p>
                </div>
              ))}
            </div>

            <div className="text-center mt-16">
               <Button size="lg" className="h-14 px-10 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold shadow-lg shadow-amber-500/20 hover:scale-105 transition-transform">
                 Start Your Application <ArrowRight className="ml-2 w-5 h-5" />
               </Button>
            </div>
          </div>
        </section>

        {/* --- Final CTA --- */}
        <section className="py-32 relative overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-900/20 pointer-events-none" />
           <div className="container mx-auto px-6 text-center relative z-10">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Ready to Impact Lives?</h2>
              <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
                Join our community of 5,000+ volunteers and be the change you wish to see.
              </p>
              <div className="flex justify-center gap-4">
                 <Button variant="outline" size="lg" className="h-14 px-8 rounded-full border-slate-700 text-slate-300 hover:bg-slate-800">
                    Learn More
                 </Button>
                 <Button size="lg" className="h-14 px-8 rounded-full bg-white text-slate-950 font-bold hover:bg-slate-200">
                    Apply Now
                 </Button>
              </div>
           </div>
        </section>

      </main>
      <Footer />
    </div>
  );
};

export default Volunteer;