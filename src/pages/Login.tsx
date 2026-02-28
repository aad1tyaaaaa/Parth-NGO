import React, { useState, useRef, useLayoutEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LogIn, Mail, Lock, ArrowRight, Quote } from "lucide-react";
import { gsap } from "gsap";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const pageRef = useRef<HTMLDivElement>(null);

  // --- Animation Setup ---
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Form Content Reveal
      gsap.from(".login-content > *", {
        y: 15,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power2.out",
        delay: 0.1
      });

      // Image Side Reveal
      gsap.from(".login-visual", {
        opacity: 0,
        duration: 1.5,
        ease: "power2.inOut",
      });

      // Image Zoom Effect (Cinematic Ken Burns)
      gsap.to(".login-bg-image", {
        scale: 1.08,
        duration: 25,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
      
      // Testimonial Card Float
      gsap.from(".testimonial-card", {
        y: 20,
        opacity: 0,
        duration: 1,
        delay: 0.8,
        ease: "back.out(1.2)"
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Login attempt:", { email, password });
    setIsLoading(false);
  };

  return (
    <div ref={pageRef} className="min-h-screen bg-[#0B0F19] text-slate-200 flex flex-col font-sans selection:bg-indigo-500/30">
      <Header />
      
      {/* Adjusted pt-36 and pb-20 to ensure perfect spacing 
        between the navbar (Header) and the Footer. 
      */}
      <main className="flex-grow flex items-center justify-center relative pt-36 pb-20 px-4 sm:px-6">
        
        {/* Ambient Noise */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none z-0" />
        
        {/* Glow Orb behind the card */}
        <div className="absolute top-1/4 -left-32 w-[30rem] h-[30rem] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none z-0" />

        {/* Dynamic Grid Split: slightly wider form area for better input sizing */}
        <div className="w-full max-w-5xl grid lg:grid-cols-[1fr_1.1fr] rounded-[2rem] overflow-hidden shadow-2xl shadow-black/50 border border-slate-800 bg-[#131B2F]/80 backdrop-blur-xl relative z-10 min-h-[600px]">
          
          {/* --- LEFT COLUMN: Login Form --- */}
          <div className="p-8 md:p-12 flex flex-col justify-center relative bg-[#0B0F19]/20">
            {/* Top accent line */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />
            
            <div className="login-content max-w-[360px] mx-auto w-full">
              
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[11px] font-bold uppercase tracking-widest mb-8 w-fit shadow-sm">
                <LogIn className="w-3.5 h-3.5" />
                Member Portal
              </div>

              <h1 className="text-3xl font-semibold text-white mb-3 tracking-tight">
                Welcome Back
              </h1>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                Access your dashboard to track impact and manage your contributions.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Email Field */}
                <div className="space-y-2 group">
                  <Label htmlFor="email" className="text-slate-300 text-sm font-medium ml-1">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5 transition-colors group-focus-within:text-indigo-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-12 h-12 py-3 bg-[#0B0F19]/60 border-slate-700/60 text-slate-100 placeholder:text-slate-600 focus:bg-[#0B0F19] focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 rounded-xl transition-all shadow-inner"
                      required
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="space-y-2 group">
                  <div className="flex justify-between items-center ml-1">
                    <Label htmlFor="password" className="text-slate-300 text-sm font-medium">Password</Label>
                    <a href="#" className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">Forgot password?</a>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5 transition-colors group-focus-within:text-indigo-400" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-12 h-12 py-3 bg-[#0B0F19]/60 border-slate-700/60 text-slate-100 placeholder:text-slate-600 focus:bg-[#0B0F19] focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 rounded-xl transition-all shadow-inner"
                      required
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <Button 
                  type="submit" 
                  className="w-full h-12 mt-6 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl shadow-lg shadow-indigo-600/20 transition-all duration-300 active:scale-[0.98] relative overflow-hidden group"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Signing In...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      Sign In 
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  )}
                </Button>
              </form>

              {/* Footer Links */}
              <div className="mt-8 pt-6 border-t border-slate-700/50">
                <p className="text-sm text-slate-400 text-center">
                  Don't have an account?{" "}
                  <a href="#" className="text-indigo-400 font-medium hover:text-indigo-300 transition-colors">
                    Join the Movement
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* --- RIGHT COLUMN: Visual Sidebar --- */}
          <div className="login-visual hidden lg:block relative overflow-hidden bg-slate-950">
            {/* Background Image */}
            <div className="absolute inset-0">
               <img 
                 src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1600&auto=format&fit=crop" 
                 alt="Community Impact" 
                 className="login-bg-image w-full h-full object-cover opacity-60 mix-blend-luminosity grayscale-[30%]"
               />
               {/* Elegant Gradient Overlays for readability */}
               <div className="absolute inset-0 bg-gradient-to-r from-[#131B2F] via-[#131B2F]/40 to-transparent" />
               <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent" />
            </div>

            {/* Content Overlay */}
            <div className="absolute inset-0 p-10 flex flex-col justify-end items-end z-10">
               <div className="testimonial-card bg-[#131B2F]/60 backdrop-blur-md p-6 rounded-2xl border border-white/5 max-w-sm shadow-2xl">
                  <div className="flex items-start gap-3">
                    <Quote className="w-6 h-6 text-indigo-400 opacity-60 shrink-0 mt-1" />
                    <div>
                      <p className="text-sm text-slate-200 leading-relaxed mb-4 font-light">
                        "Volunteering here didn't just change the community; it changed me. Seeing the direct impact of our work is the greatest reward."
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-semibold shadow-inner">
                          A
                        </div>
                        <div>
                          <div className="text-sm font-medium text-white tracking-wide">Anjali Verma</div>
                          <div className="text-xs text-slate-400">Senior Volunteer</div>
                        </div>
                      </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>

        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Login;