import { useEffect, useLayoutEffect, useRef } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Volunteer from "./pages/Volunteer";
import Donate from "./pages/Donate";
import Login from "./pages/Login";

// --- Global Config ---
gsap.registerPlugin(ScrollTrigger);
const queryClient = new QueryClient();

// --- Utility: Scroll To Top on Route Change ---
// Essential for SPA to feel like a "real" website
const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    // Optional: Kill all killing ScrollTriggers to prevent memory leaks on route change
    ScrollTrigger.getAll().forEach(t => t.kill());
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
};

// --- Utility: Global Noise Texture ---
// Adds a subtle film grain to the entire app, removing the "flat" look
const GlobalNoise = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 w-[200%] h-[200%] translate-x-[-50%] translate-y-[-50%] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] animate-noise mix-blend-overlay"></div>
    </div>
  );
};

// --- Utility: Custom Cursor (Optional Upgrade) ---
// A subtle follower ring for that "Creative Dev" feel
const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0 });
      gsap.to(follower, { x: e.clientX, y: e.clientY, duration: 0.15, ease: "power2.out" });
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <>
      <div ref={cursorRef} className="pointer-events-none fixed top-0 left-0 z-[9999] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500 mix-blend-difference hidden md:block" />
      <div ref={followerRef} className="pointer-events-none fixed top-0 left-0 z-[9998] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber-500/50 opacity-50 hidden md:block transition-transform duration-300" />
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      {/* Infrastructure Components */}
      <Toaster />
      <Sonner />
      
      {/* Global Visual Overlays */}
      <GlobalNoise />
      <CustomCursor />

      <BrowserRouter>
        {/* UX Utilities */}
        <ScrollToTop />

        {/* Route Configuration */}
        <main className="relative min-h-screen w-full bg-slate-950 text-slate-200 antialiased selection:bg-amber-500/30 selection:text-amber-200">
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/volunteer" element={<Volunteer />} />
            <Route path="/donate" element={<Donate />} />
            
            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;