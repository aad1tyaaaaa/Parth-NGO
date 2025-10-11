import { BookOpen, Heart, Briefcase, Sprout, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import educationImg from "@/assets/education-program.jpg";
import healthcareImg from "@/assets/healthcare-program.jpg";
import skillsImg from "@/assets/skills-program.jpg";
import communityImg from "@/assets/community-program.jpg";

const programs = [
  {
    title: "Education for All",
    icon: BookOpen,
    image: educationImg,
    description: "Breaking barriers to quality education through innovative learning centers and scholarship programs",
    features: ["Rural Education Centers", "Digital Literacy Camps", "Scholarship Programs", "Teacher Training"],
    color: "primary",
  },
  {
    title: "Healthcare Access",
    icon: Heart,
    image: healthcareImg,
    description: "Bringing essential healthcare services to remote communities through mobile clinics and awareness programs",
    features: ["Mobile Medical Clinics", "Health Awareness Camps", "Women & Child Healthcare", "Preventive Care"],
    color: "accent",
  },
  {
    title: "Skill Development",
    icon: Briefcase,
    image: skillsImg,
    description: "Empowering individuals with practical skills and vocational training for economic independence",
    features: ["Vocational Training", "Women Empowerment", "Youth Skill Programs", "Entrepreneurship Support"],
    color: "success",
  },
  {
    title: "Community Development",
    icon: Sprout,
    image: communityImg,
    description: "Building sustainable infrastructure and promoting eco-friendly practices for long-term community growth",
    features: ["Sustainable Agriculture", "Clean Water Initiatives", "Infrastructure Development", "Environmental Programs"],
    color: "highlight",
  },
];

const Programs = () => {
  return (
    <section id="programs" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Our Programs</h2>
          <div className="w-24 h-1 gradient-hero mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground">
            Comprehensive initiatives designed to create sustainable impact across education, health, skills, and community development
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className="bg-card rounded-xl overflow-hidden shadow-medium hover:shadow-strong transition-smooth group"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                  <div className={`w-14 h-14 bg-${program.color} rounded-full flex items-center justify-center mb-3`}>
                    <program.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">{program.title}</h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-muted-foreground mb-6">{program.description}</p>

                <div className="space-y-2 mb-6">
                  {program.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 bg-${program.color} rounded-full`}></div>
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button variant="ghost" className="group/btn">
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-smooth" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
