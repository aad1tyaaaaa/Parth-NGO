import { Quote } from "lucide-react";

const stories = [
  {
    name: "Priya Sharma",
    role: "Scholarship Recipient",
    story:
      "Thanks to Parth Organisation's scholarship program, I'm now pursuing my engineering degree. They didn't just provide financial support—they believed in my dreams when no one else did.",
    image: "👩‍🎓",
  },
  {
    name: "Rajesh Kumar",
    role: "Community Leader",
    story:
      "The mobile health clinic has been a blessing for our village. Access to healthcare that once took a full day's journey is now available right here, saving lives and giving hope.",
    image: "👨‍⚕️",
  },
  {
    name: "Meera Patel",
    role: "Vocational Training Graduate",
    story:
      "The skill development program taught me tailoring and business management. Today, I run my own boutique and employ three other women from my community.",
    image: "👗",
  },
];

const Stories = () => {
  return (
    <section id="stories" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Success Stories</h2>
          <div className="w-24 h-1 gradient-hero mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground">
            Real stories from real people whose lives have been transformed through our programs
          </p>
        </div>

        {/* Stories Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-8 shadow-medium border border-border hover:shadow-strong transition-smooth"
            >
              <Quote className="w-12 h-12 text-primary/20 mb-6" />
              <p className="font-quote text-muted-foreground mb-6 leading-relaxed italic">{story.story}</p>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-3xl">
                  {story.image}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{story.name}</h4>
                  <p className="text-sm text-muted-foreground">{story.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-lg text-muted-foreground mb-4">Want to share your story or learn more?</p>
          <p className="text-sm text-muted-foreground">
            Contact us at{" "}
            <a href="mailto:stories@parthorganisation.org" className="text-primary hover:underline">
              stories@parthorganisation.org
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Stories;
