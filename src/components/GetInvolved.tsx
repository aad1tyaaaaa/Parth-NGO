import { Heart, Users, Handshake, Megaphone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const GetInvolved = () => {
  const ways = [
    {
      icon: Heart,
      title: "Donate",
      description: "Make a one-time or recurring donation to support our programs and help us reach more communities.",
      options: ["One-time Donation", "Monthly Giving", "Project-specific Funding"],
      color: "primary",
      cta: "Start Giving",
    },
    {
      icon: Users,
      title: "Volunteer",
      description: "Join our team of dedicated volunteers and contribute your time, skills, and passion to make a difference.",
      options: ["Individual Volunteering", "Corporate Volunteering", "Student Programs"],
      color: "success",
      cta: "Join Us",
    },
    {
      icon: Handshake,
      title: "Partner",
      description: "Collaborate with us through corporate partnerships, NGO collaborations, or institutional support.",
      options: ["Corporate Partnerships", "NGO Collaborations", "Academic Partnerships"],
      color: "accent",
      cta: "Partner With Us",
    },
    {
      icon: Megaphone,
      title: "Advocate",
      description: "Amplify our message and help raise awareness about the issues affecting underprivileged communities.",
      options: ["Social Media Campaigns", "Community Events", "Awareness Programs"],
      color: "highlight",
      cta: "Spread The Word",
    },
  ];

  return (
    <section id="get-involved" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Get Involved</h2>
          <div className="w-24 h-1 gradient-hero mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground">
            There are many ways to support our mission. Choose the path that resonates with you and join us in creating lasting change.
          </p>
        </div>

        {/* Ways to Get Involved */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {ways.map((way, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-8 shadow-medium border border-border hover:shadow-strong transition-smooth group"
            >
              <div className={`w-16 h-16 bg-${way.color}/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-smooth`}>
                <way.icon className={`w-8 h-8 text-${way.color}`} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">{way.title}</h3>
              <p className="text-muted-foreground mb-6">{way.description}</p>
              <ul className="space-y-2 mb-6">
                {way.options.map((option, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 bg-${way.color} rounded-full`}></div>
                    <span className="text-sm text-foreground">{option}</span>
                  </li>
                ))}
              </ul>
              <Button variant="ghost" className="group/btn">
                {way.cta}
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-smooth" />
              </Button>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="gradient-hero rounded-xl p-12 text-center shadow-strong">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Make a Difference?</h3>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Every contribution, no matter how small, creates ripples of positive change. Join us today and be part of something meaningful.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="accent" size="lg">
              Donate Now
              <Heart className="w-5 h-5" fill="currentColor" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20 hover:text-white"
            >
              Become a Volunteer
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInvolved;
