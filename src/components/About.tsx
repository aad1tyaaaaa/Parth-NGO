import { Target, Eye, Heart, Shield } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">About Parth Organisation</h2>
          <div className="w-24 h-1 gradient-hero mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground">
            Guiding communities towards a better tomorrow through compassion, dedication, and sustainable impact
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-card rounded-xl p-8 shadow-medium border border-border hover:shadow-strong transition-smooth">
            <div className="w-16 h-16 gradient-hero rounded-full flex items-center justify-center mb-6">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-foreground">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              Parth Organisation is dedicated to transforming lives through education, healthcare, and community
              development initiatives for underprivileged communities. We believe in creating sustainable change that
              empowers individuals and strengthens communities.
            </p>
          </div>

          <div className="bg-card rounded-xl p-8 shadow-medium border border-border hover:shadow-strong transition-smooth">
            <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mb-6">
              <Eye className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-foreground">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              We envision a world where every individual has access to quality education, healthcare, and opportunities
              for growth. Through collaborative efforts and innovative solutions, we strive to build resilient
              communities that thrive for generations.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold mb-12 text-foreground">Our Core Values</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:scale-110 transition-smooth">
                <Heart className="w-10 h-10 text-primary group-hover:text-white transition-smooth" />
              </div>
              <h4 className="font-semibold text-lg mb-2 text-foreground">Compassion & Empathy</h4>
              <p className="text-sm text-muted-foreground">Leading with heart in everything we do</p>
            </div>

            <div className="group">
              <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-success group-hover:scale-110 transition-smooth">
                <Users className="w-10 h-10 text-success group-hover:text-white transition-smooth" />
              </div>
              <h4 className="font-semibold text-lg mb-2 text-foreground">Community First</h4>
              <p className="text-sm text-muted-foreground">Prioritizing community needs and voices</p>
            </div>

            <div className="group">
              <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-accent group-hover:scale-110 transition-smooth">
                <Target className="w-10 h-10 text-accent group-hover:text-white transition-smooth" />
              </div>
              <h4 className="font-semibold text-lg mb-2 text-foreground">Sustainable Impact</h4>
              <p className="text-sm text-muted-foreground">Creating lasting, meaningful change</p>
            </div>

            <div className="group">
              <div className="w-20 h-20 bg-highlight/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-highlight group-hover:scale-110 transition-smooth">
                <Shield className="w-10 h-10 text-highlight group-hover:text-white transition-smooth" />
              </div>
              <h4 className="font-semibold text-lg mb-2 text-foreground">Transparency</h4>
              <p className="text-sm text-muted-foreground">Accountability in all our operations</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Fix Users import
import { Users } from "lucide-react";

export default About;
