import { useEffect, useState } from "react";
import { gsap } from "gsap";

const Loading = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline();

    // Animate progress bar
    gsap.to({}, {
      duration: 2,
      onUpdate: function() {
        setProgress(Math.round(this.progress() * 100));
      },
      ease: "power2.out"
    });

    // Animate logo
    tl.from(".loading-logo", {
      scale: 0,
      rotation: -180,
      duration: 1,
      ease: "back.out(1.7)"
    })
    .from(".loading-text", {
      opacity: 0,
      y: 20,
      duration: 0.5
    }, "-=0.5")
    .from(".loading-bar", {
      scaleX: 0,
      duration: 1.5,
      ease: "power2.out"
    }, "-=0.5");

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-background flex items-center justify-center">
      <div className="text-center">
        {/* Logo */}
        <div className="loading-logo w-20 h-20 rounded-full gradient-hero flex items-center justify-center mx-auto mb-8">
          <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        </div>

        {/* Text */}
        <div className="loading-text mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">Parth Organisation</h2>
          <p className="text-muted-foreground">Building futures, transforming lives</p>
        </div>

        {/* Progress Bar */}
        <div className="w-64 mx-auto">
          <div className="loading-bar bg-secondary rounded-full h-2 overflow-hidden">
            <div
              className="h-full gradient-hero rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-sm text-muted-foreground mt-2">{progress}%</p>
        </div>
      </div>
    </div>
  );
};

export default Loading;
