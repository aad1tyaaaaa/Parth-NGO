import { TrendingUp, Users, MapPin, Award } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const Impact = () => {
  const stats = [
    {
      icon: Users,
      value: "50,000+",
      label: "Meals Served",
      progress: 85,
      color: "primary",
    },
    {
      icon: Award,
      value: "5,000+",
      label: "Children Educated",
      progress: 75,
      color: "success",
    },
    {
      icon: MapPin,
      value: "100+",
      label: "Villages Reached",
      progress: 90,
      color: "accent",
    },
    {
      icon: TrendingUp,
      value: "75%",
      label: "Program Success Rate",
      progress: 75,
      color: "highlight",
    },
  ];

  return (
    <section id="impact" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Our Impact</h2>
          <div className="w-24 h-1 gradient-hero mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground">
            Real numbers, real lives transformed. See the tangible difference we're making in communities across the region
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-8 shadow-medium border border-border hover:shadow-strong transition-smooth group"
            >
              <div className="flex items-start justify-between mb-6">
                <div className={`w-16 h-16 bg-${stat.color}/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-smooth`}>
                  <stat.icon className={`w-8 h-8 text-${stat.color}`} />
                </div>
              </div>
              <h3 className="text-4xl font-bold mb-2 text-foreground">{stat.value}</h3>
              <p className="text-muted-foreground mb-4">{stat.label}</p>
              <Progress value={stat.progress} className="h-2" />
            </div>
          ))}
        </div>

        {/* Additional Impact Metrics */}
        <div className="bg-card rounded-xl p-8 md:p-12 shadow-medium border border-border">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold gradient-hero bg-clip-text text-transparent mb-2">12</div>
              <p className="text-muted-foreground">Years of Service</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold gradient-hero bg-clip-text text-transparent mb-2">250+</div>
              <p className="text-muted-foreground">Active Volunteers</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold gradient-hero bg-clip-text text-transparent mb-2">30+</div>
              <p className="text-muted-foreground">Partner Organizations</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;
