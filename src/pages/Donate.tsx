import React, { useState, useRef, useLayoutEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Heart, CreditCard, Smartphone, Building2, Globe, CheckCircle, ArrowRight, ShieldCheck, IndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// --- Types ---
type DonationFrequency = "one-time" | "monthly";
type PaymentMethod = "card" | "upi" | "bank" | "paypal";

// --- Sub-Component: Amount Button ---
const AmountButton = ({ 
  amount, 
  selected, 
  onClick 
}: { 
  amount: number; 
  selected: boolean; 
  onClick: () => void; 
}) => (
  <button
    onClick={onClick}
    className={`relative h-16 rounded-xl border-2 transition-all duration-300 flex items-center justify-center text-lg font-bold
      ${selected 
        ? "border-amber-500 bg-amber-500/10 text-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.3)]" 
        : "border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-600 hover:bg-slate-800"}
    `}
  >
    ₹{amount}
    {selected && (
      <div className="absolute top-0 right-0 -mt-2 -mr-2 w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center">
        <CheckCircle className="w-4 h-4 text-slate-950" />
      </div>
    )}
  </button>
);

// --- Main Page Component ---
const Donate = () => {
  const [amount, setAmount] = useState<string>("");
  const [customAmount, setCustomAmount] = useState<string>("");
  const [frequency, setFrequency] = useState<DonationFrequency>("one-time");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  // Goal Data
  const GOAL = 100000;
  const RAISED = 75450;
  const PROGRESS = (RAISED / GOAL) * 100;

  // --- Animation Setup ---
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Text Reveal
      gsap.from(".hero-text", {
        y: 50,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out",
        delay: 0.2
      });

      // Progress Bar Fill
      gsap.fromTo(".progress-fill", 
        { width: "0%" },
        { width: `${PROGRESS}%`, duration: 1.5, ease: "power2.out", delay: 0.5 }
      );

      // Form Entrance
      gsap.from(formRef.current, {
        y: 100,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.4
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // --- Handlers ---
  const handleAmountSelect = (val: string) => {
    setAmount(val);
    setCustomAmount("");
  };

  const handleCustomAmount = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    setAmount("");
  };

  const handleNext = () => {
    if (step === 1 && !amount && !customAmount) return; // Validation
    
    // Animate Step Transition
    gsap.to(".step-content", {
      x: -50,
      opacity: 0,
      duration: 0.3,
      onComplete: () => {
        setStep(prev => prev + 1);
        gsap.fromTo(".step-content", 
          { x: 50, opacity: 0 }, 
          { x: 0, opacity: 1, duration: 0.3 }
        );
      }
    });
  };

  const handleBack = () => {
    gsap.to(".step-content", {
      x: 50,
      opacity: 0,
      duration: 0.3,
      onComplete: () => {
        setStep(prev => prev - 1);
        gsap.fromTo(".step-content", 
          { x: -50, opacity: 0 }, 
          { x: 0, opacity: 1, duration: 0.3 }
        );
      }
    });
  };

  const handleDonate = () => {
    setIsProcessing(true);
    // Simulate API
    setTimeout(() => {
      setIsProcessing(false);
      setStep(3);
    }, 2000);
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-slate-950 text-slate-200">
      <Header />
      
      <main>
        {/* --- Hero Section --- */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-indigo-900/20 blur-[150px] pointer-events-none" />

          <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
            <div className="hero-text inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 mb-8">
               <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
               <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">Your Impact Matters</span>
            </div>

            <h1 className="hero-text text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-[1.1]">
              Make a Difference <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">Today.</span>
            </h1>
            
            <p className="hero-text text-xl text-slate-400 mb-12 leading-relaxed max-w-2xl mx-auto">
              Your generosity fuels our mission. 100% of your donation goes directly to field programs.
            </p>

            {/* Progress Tracker */}
            <div className="hero-text max-w-xl mx-auto bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-2xl">
               <div className="flex justify-between items-end mb-4">
                  <div>
                    <p className="text-sm text-slate-400 font-medium mb-1">Total Raised</p>
                    <p className="text-3xl font-bold text-white">₹{RAISED.toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-400 font-medium mb-1">Goal</p>
                    <p className="text-xl font-semibold text-slate-300">₹{GOAL.toLocaleString()}</p>
                  </div>
               </div>
               <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                  <div className="progress-fill h-full bg-gradient-to-r from-indigo-500 to-amber-500 rounded-full" />
               </div>
               <p className="text-xs text-slate-500 mt-3 text-center">
                 Join 1,240+ donors helping us reach our target.
               </p>
            </div>
          </div>
        </section>

        {/* --- Donation Form Section --- */}
        <section className="pb-32 px-4">
          <div ref={formRef} className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-[2.5rem] shadow-2xl overflow-hidden relative">
             {/* Decorative Glow */}
             <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none" />

             {/* Header */}
             <div className="bg-slate-950/50 border-b border-white/5 p-8 flex items-center justify-between">
                <div>
                   <h3 className="text-xl font-bold text-white">
                      {step === 1 && "Select Amount"}
                      {step === 2 && "Payment Method"}
                      {step === 3 && "Thank You"}
                   </h3>
                   <p className="text-sm text-slate-400">Step {step} of 3</p>
                </div>
                <div className="flex gap-2">
                   {[1, 2, 3].map(i => (
                      <div key={i} className={`w-3 h-3 rounded-full transition-colors duration-300 ${i <= step ? "bg-amber-500" : "bg-slate-800"}`} />
                   ))}
                </div>
             </div>

             {/* Form Content */}
             <div className="p-8 md:p-12 step-content min-h-[400px]">
                
                {/* STEP 1: Amount */}
                {step === 1 && (
                   <div className="space-y-8">
                      {/* Frequency Toggle */}
                      <div className="flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 w-full md:w-fit mx-auto">
                         <button 
                           onClick={() => setFrequency("one-time")}
                           className={`flex-1 md:flex-none px-8 py-2.5 rounded-lg text-sm font-semibold transition-all ${frequency === "one-time" ? "bg-slate-800 text-white shadow-sm" : "text-slate-400 hover:text-white"}`}
                         >
                           Give Once
                         </button>
                         <button 
                           onClick={() => setFrequency("monthly")}
                           className={`flex-1 md:flex-none px-8 py-2.5 rounded-lg text-sm font-semibold transition-all ${frequency === "monthly" ? "bg-amber-600 text-white shadow-sm" : "text-slate-400 hover:text-white"}`}
                         >
                           Monthly Heartbeat
                         </button>
                      </div>

                      {/* Presets */}
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                         {[500, 1000, 2500, 5000, 10000].map((amt) => (
                            <AmountButton 
                              key={amt} 
                              amount={amt} 
                              selected={amount === amt.toString()} 
                              onClick={() => handleAmountSelect(amt.toString())} 
                            />
                         ))}
                         {/* Custom Input */}
                         <div className={`relative h-16 rounded-xl border-2 transition-all flex items-center px-4 ${customAmount ? "border-amber-500 bg-amber-500/10" : "border-slate-800 bg-slate-900/50"}`}>
                            <span className="text-slate-400 text-lg font-bold mr-2">₹</span>
                            <input 
                              type="number" 
                              placeholder="Custom"
                              value={customAmount}
                              onChange={handleCustomAmount}
                              className="bg-transparent border-0 outline-none text-lg font-bold text-white placeholder:text-slate-600 w-full"
                            />
                         </div>
                      </div>

                      <div className="pt-4">
                         <Button onClick={handleNext} size="lg" className="w-full h-14 text-lg font-bold bg-white text-slate-950 hover:bg-indigo-50 transition-transform active:scale-[0.98]">
                            Continue <ArrowRight className="ml-2 w-5 h-5" />
                         </Button>
                      </div>
                   </div>
                )}

                {/* STEP 2: Payment */}
                {step === 2 && (
                   <div className="space-y-8">
                      <RadioGroup value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as PaymentMethod)} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         {/* Card Option */}
                         <div className={`cursor-pointer border rounded-2xl p-4 flex items-center gap-4 transition-all ${paymentMethod === "card" ? "border-amber-500 bg-amber-500/10" : "border-slate-800 bg-slate-950/50 hover:border-slate-600"}`}>
                            <RadioGroupItem value="card" id="card" className="border-slate-500 text-amber-500" />
                            <Label htmlFor="card" className="flex-grow cursor-pointer">
                               <div className="font-bold text-white mb-1">Credit / Debit Card</div>
                               <div className="text-xs text-slate-400">Secure transfer via Stripe</div>
                            </Label>
                            <CreditCard className="w-6 h-6 text-slate-400" />
                         </div>

                         {/* UPI Option */}
                         <div className={`cursor-pointer border rounded-2xl p-4 flex items-center gap-4 transition-all ${paymentMethod === "upi" ? "border-amber-500 bg-amber-500/10" : "border-slate-800 bg-slate-950/50 hover:border-slate-600"}`}>
                            <RadioGroupItem value="upi" id="upi" className="border-slate-500 text-amber-500" />
                            <Label htmlFor="upi" className="flex-grow cursor-pointer">
                               <div className="font-bold text-white mb-1">UPI</div>
                               <div className="text-xs text-slate-400">Google Pay, PhonePe, Paytm</div>
                            </Label>
                            <Smartphone className="w-6 h-6 text-slate-400" />
                         </div>
                         
                         {/* Bank Option */}
                         <div className={`cursor-pointer border rounded-2xl p-4 flex items-center gap-4 transition-all ${paymentMethod === "bank" ? "border-amber-500 bg-amber-500/10" : "border-slate-800 bg-slate-950/50 hover:border-slate-600"}`}>
                            <RadioGroupItem value="bank" id="bank" className="border-slate-500 text-amber-500" />
                            <Label htmlFor="bank" className="flex-grow cursor-pointer">
                               <div className="font-bold text-white mb-1">Net Banking</div>
                               <div className="text-xs text-slate-400">Direct bank transfer</div>
                            </Label>
                            <Building2 className="w-6 h-6 text-slate-400" />
                         </div>

                         {/* Paypal Option */}
                         <div className={`cursor-pointer border rounded-2xl p-4 flex items-center gap-4 transition-all ${paymentMethod === "paypal" ? "border-amber-500 bg-amber-500/10" : "border-slate-800 bg-slate-950/50 hover:border-slate-600"}`}>
                            <RadioGroupItem value="paypal" id="paypal" className="border-slate-500 text-amber-500" />
                            <Label htmlFor="paypal" className="flex-grow cursor-pointer">
                               <div className="font-bold text-white mb-1">PayPal</div>
                               <div className="text-xs text-slate-400">International payments</div>
                            </Label>
                            <Globe className="w-6 h-6 text-slate-400" />
                         </div>
                      </RadioGroup>

                      {/* Dynamic Inputs Based on Method (Simplified for UI Demo) */}
                      <div className="p-6 bg-slate-950/50 rounded-2xl border border-white/5 space-y-4 animate-fade-in">
                         {paymentMethod === "card" && (
                            <>
                              <div className="space-y-2">
                                <Label className="text-slate-300">Card Number</Label>
                                <Input className="bg-slate-900 border-slate-700 h-12 rounded-lg text-white" placeholder="0000 0000 0000 0000" />
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label className="text-slate-300">Expiry</Label>
                                  <Input className="bg-slate-900 border-slate-700 h-12 rounded-lg text-white" placeholder="MM/YY" />
                                </div>
                                <div className="space-y-2">
                                  <Label className="text-slate-300">CVC</Label>
                                  <Input className="bg-slate-900 border-slate-700 h-12 rounded-lg text-white" placeholder="123" />
                                </div>
                              </div>
                            </>
                         )}
                         {paymentMethod === "upi" && (
                            <div className="space-y-2">
                               <Label className="text-slate-300">UPI ID</Label>
                               <Input className="bg-slate-900 border-slate-700 h-12 rounded-lg text-white" placeholder="username@upi" />
                            </div>
                         )}
                         {/* Add other method inputs as needed */}
                      </div>

                      <div className="flex gap-4 pt-4">
                         <Button variant="outline" onClick={handleBack} size="lg" className="flex-1 h-14 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white">
                            Back
                         </Button>
                         <Button onClick={handleDonate} size="lg" className="flex-[2] h-14 text-lg font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-lg shadow-amber-500/20" disabled={isProcessing}>
                            {isProcessing ? "Processing..." : `Pay ₹${amount || customAmount}`}
                         </Button>
                      </div>
                      
                      <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
                         <ShieldCheck className="w-4 h-4" />
                         Secure 256-bit SSL Encrypted Payment
                      </div>
                   </div>
                )}

                {/* STEP 3: Success */}
                {step === 3 && (
                   <div className="text-center py-12 flex flex-col items-center">
                      <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6 animate-bounce-gentle">
                         <CheckCircle className="w-12 h-12 text-emerald-500" />
                      </div>
                      <h3 className="text-3xl font-bold text-white mb-4">Thank You!</h3>
                      <p className="text-slate-400 max-w-md mx-auto mb-10 text-lg">
                         Your generous donation has been processed securely. A receipt has been sent to your email.
                      </p>
                      <Button variant="outline" onClick={() => setStep(1)} className="h-12 px-8 border-slate-700 text-slate-300 hover:bg-slate-800">
                         Make Another Donation
                      </Button>
                   </div>
                )}

             </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Donate;