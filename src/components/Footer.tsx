import React, { useEffect, useRef, useState } from "react";
import { Mail, Phone, MapPin, Facebook, Instagram, ArrowUp, Send, LucideIcon } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// --- Types ---
interface FooterLink {
  label: string;
  action: string; // ID to scroll to or URL
  isExternal?: boolean;
}

interface SocialLink {
  id: string;
  icon: LucideIcon;
  url: string;
  label: string;
}

// --- Data Configuration ---
const LINKS: Record<string, FooterLink[]> = {
  organization: [
    { label: "About Us", action: "about" },
    { label: "Our Programs", action: "programs" },
    { label: "Impact", action: "impact" },
    { label: "Success Stories", action: "stories" },
  ],
  action: [
    { label: "Donate Now", action: "donate" },
    { label: "Volunteer", action: "volunteer" },
    { label: "Partner With Us", action: "partner" },
    { label: "Careers", action: "#" },
  ],
  legal: [
    { label: "Privacy Policy", action: "#" },
    { label: "Terms of Service", action: "#" },
    { label: "Cookie Policy", action: "#" },
  ]
};

const SOCIALS: SocialLink[] = [
  { id: "fb", icon: Facebook, url: "https://www.facebook.com/share/17SMxjNNaX/", label: "Facebook" },
  { id: "ig", icon: Instagram, url: "https://www.instagram.com/foundationparth?igsh=MWoyYnl6Ympla2Z0bQ==", label: "Instagram" },
];

// --- Sub-Component: Magnetic Button ---
const MagneticButton = ({ children, href }: { children: React.ReactNode; href: string }) => {
  const btnRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = btnRef.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, "x", { duration: 1, ease: "elastic.out(1, 0.3)" });
    const yTo = gsap.quickTo(el, "y", { duration: 1, ease: "elastic.out(1, 0.3)" });

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { left, top, width, height } = el.getBoundingClientRect();
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);
      xTo(x * 0.3); // Magnetic strength
      yTo(y * 0.3);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <a
      ref={btnRef}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="relative flex h-12 w-12 items-center justify-center rounded-full border border-slate-700 bg-slate-800/50 text-slate-300 transition-colors hover:border-amber-500 hover:bg-amber-500 hover:text-white"
    >
      {children}
    </a>
  );
};

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");

  // Smooth Scroll Handler
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 80%",
        },
      });

      // 1. Reveal Background Text
      gsap.fromTo(".watermark-text", 
        { y: 100, opacity: 0 },
        { y: 0, opacity: 0.03, duration: 1.5, ease: "power4.out" }
      );

      // 2. Stagger Columns
      tl.fromTo(".footer-col",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: "power2.out" }
      );

      // 3. Reveal Bottom Bar
      tl.fromTo(".footer-bottom",
        { scaleX: 0 },
        { scaleX: 1, duration: 1, ease: "expo.out" },
        "-=0.4"
      ).fromTo(".footer-bottom-content", 
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.5 },
        "-=0.5"
      );

    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="relative bg-slate-950 pt-24 pb-12 overflow-hidden text-slate-200">
      
      {/* Decorative Background Watermark */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none select-none leading-none">
        <h1 className="watermark-text text-[15vw] md:text-[20vw] font-bold text-white text-center opacity-[0.03] tracking-tighter translate-y-1/4">
          PARTH
        </h1>
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        
        {/* --- Top Section: CTA & Brand --- */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          
          {/* Brand & Newsletter */}
          <div className="footer-col space-y-8">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Parth Organisation Logo"
                className="h-12 w-auto"
              />
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl text-white leading-none">Parth</span>
                <span className="text-xs text-slate-400">Organisation</span>
              </div>
            </div>
            
            <p className="text-slate-400 max-w-md text-lg leading-relaxed">
              Empowering communities through education, healthcare, and sustainable development. Join us in building a better tomorrow.
            </p>

            {/* Interactive Newsletter Input */}
            <div className="relative max-w-md group">
              <input
                type="email"
                placeholder="Subscribe to our newsletter"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-full py-4 pl-6 pr-14 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all duration-300"
              />
              <button className="absolute right-2 top-2 p-2 rounded-full bg-amber-500 text-white hover:bg-amber-600 hover:scale-105 active:scale-95 transition-all duration-300">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-12">
            
            {/* Column 1 */}
            <div className="footer-col">
              <h4 className="font-bold text-white mb-6">Organization</h4>
              <ul className="space-y-4">
                {LINKS.organization.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => scrollToSection(link.action)}
                      className="text-slate-400 hover:text-amber-400 transition-colors duration-300 text-sm font-medium flex items-center gap-2 group"
                    >
                      <span className="w-0 h-px bg-amber-400 transition-all duration-300 group-hover:w-3"></span>
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2 */}
            <div className="footer-col">
              <h4 className="font-bold text-white mb-6">Get Involved</h4>
              <ul className="space-y-4">
                {LINKS.action.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => scrollToSection(link.action)}
                      className="text-slate-400 hover:text-amber-400 transition-colors duration-300 text-sm font-medium flex items-center gap-2 group"
                    >
                      <span className="w-0 h-px bg-amber-400 transition-all duration-300 group-hover:w-3"></span>
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Contact Info */}
            <div className="footer-col col-span-2 md:col-span-1">
              <h4 className="font-bold text-white mb-6">Contact</h4>
              <ul className="space-y-6">
                <li className="flex items-start gap-3">
                  <div className="p-2 rounded-full bg-slate-800/50 text-amber-500 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <a href="mailto:parthfoundation11@gmail.com" className="text-sm text-slate-400 hover:text-white transition-colors">
                    parthfoundation11<br/>@gmail.com
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <div className="p-2 rounded-full bg-slate-800/50 text-amber-500 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <a href="tel:+918858670114" className="text-sm text-slate-400 hover:text-white transition-colors">
                    +91 8858670114
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <div className="p-2 rounded-full bg-slate-800/50 text-amber-500 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="text-sm text-slate-400">
                    123 Community Lane,<br/> Mumbai, India
                  </span>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* --- Bottom Section: Separator & Meta --- */}
        <div className="footer-bottom h-px w-full bg-gradient-to-r from-transparent via-slate-800 to-transparent mb-8"></div>

        <div className="footer-bottom-content flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-slate-500">
          
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <span>© 2025 Parth Organisation.</span>
            <div className="flex gap-6">
              <a href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-amber-400 transition-colors">Terms</a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {SOCIALS.map((social) => (
              <MagneticButton key={social.id} href={social.url}>
                <social.icon className="w-5 h-5" />
              </MagneticButton>
            ))}
            
            {/* Scroll to Top Button */}
            <button
              onClick={scrollToTop}
              className="ml-4 p-3 rounded-full bg-slate-800 hover:bg-slate-700 text-white transition-colors duration-300 group"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;