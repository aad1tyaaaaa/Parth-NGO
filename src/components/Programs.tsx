import React, { useState, useRef, useEffect } from "react";
import { BookOpen, Heart, Briefcase, Building, ArrowRight, X, LucideIcon } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Dialog, DialogContent, DialogClose } from "@/components/ui/dialog";

// IMPORTANT: Replace these with your actual image imports
import educationImg from "../assets/education-program.jpg"; 
import healthcareImg from "../assets/healthcare-program.jpg";
import skillsImg from "../assets/skills-program.jpg";
import communityImg from "../assets/community-program.jpg";

gsap.registerPlugin(ScrollTrigger);

// --- Types ---
interface Program {
  id: string;
  title: string;
  icon: LucideIcon;
  image: string;
  description: string;
  features: string[];
  gradient: string;
  gridSpan: string;
}

// --- Data ---
const PROGRAMS: Program[] = [
  {
    id: "edu",
    title: "Education for All",
    icon: BookOpen,
    image: educationImg,
    description: "Breaking barriers to quality education through innovative learning centers.",
    features: ["Rural Education Centers", "Digital Literacy Camps", "Scholarship Programs", "Teacher Training"],
    gradient: "from-blue-500 to-cyan-400",
    gridSpan: "md:col-span-2 lg:col-span-2",
  },
  {
    id: "health",
    title: "Healthcare Access",
    icon: Heart,
    image: healthcareImg,
    description: "Bringing essential healthcare services to remote communities.",
    features: ["Mobile Medical Clinics", "Health Awareness Camps", "Women & Child Healthcare", "Preventive Care"],
    gradient: "from-rose-500 to-pink-500",
    gridSpan: "md:col-span-1 lg:col-span-1",
  },
  {
    id: "skills",
    title: "Skill Development",
    icon: Briefcase,
    image: skillsImg,
    description: "Empowering individuals with practical vocational training.",
    features: ["Vocational Training", "Women Empowerment", "Youth Skill Programs", "Entrepreneurship Support"],
    gradient: "from-amber-400 to-orange-500",
    gridSpan: "md:col-span-1 lg:col-span-1",
  },
  {
    id: "community",
    title: "Community Growth",
    icon: Building,
    image: communityImg,
    description: "Building sustainable infrastructure for long-term growth.",
    features: ["Sustainable Agriculture", "Clean Water Initiatives", "Infrastructure Development", "Environmental Programs"],
    gradient: "from-emerald-400 to-green-600",
    gridSpan: "md:col-span-2 lg:col-span-2",
  },
];

// --- Sub-Component: 3D Tilt Card ---
const ProgramCard = ({ 
  program, 
  onClick 
}: { 
  program: Program; 
  onClick: (p: Program) => void 
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / (width / 2);
    const y = (e.clientY - top - height / 2) / (height / 2);

    gsap.to(cardRef.current, {
      rotateY: x * 5,
      rotateX: -y * 5,
      transformPerspective: 1000,
      duration: 0.4,
      ease: "power2.out",
    });

    if (contentRef.current) {
      gsap.to(contentRef.current, {
        x: x * 10,
        y: y * 10,
        duration: 0.4,
      });
    }
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, { rotateY: 0, rotateX: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
    if (contentRef.current) gsap.to(contentRef.current, { x: 0, y: 0, duration: 0.6 });
  };

  const handleMouseEnter = () => {
    if (imageRef.current) {
      gsap.to(imageRef.current, { scale: 1.1, duration: 0.8, ease: "power2.out" });
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { handleMouseLeave(); if (imageRef.current) gsap.to(imageRef.current, { scale: 1, duration: 0.6 }); }}
      onMouseEnter={handleMouseEnter}
      onClick={() => onClick(program)}
      className={`relative group overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 cursor-pointer ${program.gridSpan} h-[400px]`}
    >
      <div className="absolute inset-0 z-0">
        <img
          ref={imageRef}
          src={program.image}
          alt={program.title}
          className="w-full h-full object-cover opacity-60 transition-opacity duration-500 group-hover:opacity-40"
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>
      </div>

      <div ref={contentRef} className="relative z-10 h-full flex flex-col justify-end p-8">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-br ${program.gradient} shadow-lg transform group-hover:-translate-y-2 transition-transform duration-300`}>
          <program.icon className="w-7 h-7 text-white" />
        </div>

        <h3 className="text-3xl font-bold text-white mb-2 leading-tight">{program.title}</h3>
        
        <div className="h-0 overflow-hidden group-hover:h-auto transition-all duration-500 ease-in-out">
             <p className="text-slate-300 text-sm mb-6 pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                {program.description}
             </p>
        </div>

        <div className="flex items-center gap-2 text-white font-medium text-sm mt-2 group/btn">
          <span className={`bg-clip-text text-transparent bg-gradient-to-r ${program.gradient}`}>
            Explore Program
          </span>
          <ArrowRight className="w-4 h-4 text-white group-hover/btn:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>
  );
};

// --- Main Component ---
const Programs = () => {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".header-reveal", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: { trigger: ".header-container", start: "top 80%" },
      });

      gsap.from(".bento-item", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: { trigger: ".bento-grid", start: "top 75%" },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="programs" className="relative py-32 bg-slate-950 text-slate-200">
      <div className="container mx-auto px-6 max-w-7xl">
        
        <div className="header-container text-center max-w-3xl mx-auto mb-20">
          <div className="header-reveal inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase">Impact Areas</span>
          </div>
          
          <h2 className="header-reveal text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Our Programs
          </h2>
          <p className="header-reveal text-lg text-slate-400 leading-relaxed">
            Comprehensive initiatives designed to create sustainable impact across 
            education, health, skills, and community development.
          </p>
        </div>

        <div className="bento-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {PROGRAMS.map((program) => (
            <div key={program.id} className={`bento-item ${program.gridSpan}`}>
              <ProgramCard program={program} onClick={setSelectedProgram} />
            </div>
          ))}
        </div>

        <Dialog open={!!selectedProgram} onOpenChange={() => setSelectedProgram(null)}>
          <DialogContent className="max-w-3xl p-0 overflow-hidden bg-slate-900 border-slate-800 text-slate-200">
            {selectedProgram && (
              <div className="flex flex-col md:flex-row">
                <div className="relative w-full md:w-2/5 h-64 md:h-auto">
                   <img 
                    src={selectedProgram.image} 
                    alt={selectedProgram.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${selectedProgram.gradient} opacity-60 mix-blend-multiply`}></div>
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <selectedProgram.icon className="w-12 h-12 text-white mb-4 drop-shadow-lg" />
                    <h3 className="text-3xl font-bold text-white leading-none drop-shadow-md">{selectedProgram.title}</h3>
                  </div>
                </div>

                <div className="flex-1 p-8 md:p-10 relative">
                  <DialogClose className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-800 transition-colors">
                    <X className="w-5 h-5 text-slate-400" />
                  </DialogClose>
                  
                  <p className="text-lg text-slate-300 leading-relaxed mb-8">
                    {selectedProgram.description}
                  </p>

                  <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4">Key Initiatives</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedProgram.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/50 border border-slate-800 hover:border-slate-700 transition-colors">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${selectedProgram.gradient}`} />
                        <span className="text-sm font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 pt-6 border-t border-slate-800 flex justify-end">
                    <button className={`px-6 py-3 rounded-lg bg-gradient-to-r ${selectedProgram.gradient} text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300`}>
                       Support This Cause
                    </button>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default Programs;