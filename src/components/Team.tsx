import { Shield, Users } from "lucide-react";

const Team = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-transparent via-blue-900/10 to-transparent">
      <div className="container mx-auto px-4 md:px-6">
        {/* Team Members */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold mb-8 text-foreground">Our Team</h3>
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll">
              {/* Active Members */}
              {[
                "Amit Mishra", "Durgesh Tiwari", "Yogesh Ojha", "Akhilesh Tiwari",
                "Satish Pandey", "Pradeep Mishra", "Ritesh Sahi"
              ].concat([
                "Amit Mishra", "Durgesh Tiwari", "Yogesh Ojha", "Akhilesh Tiwari",
                "Satish Pandey", "Pradeep Mishra", "Ritesh Sahi"
              ]).map((member, index) => (
                <div key={`active-${index}`} className="flex-shrink-0 w-48 mx-4">
                  <div className="bg-card rounded-xl p-6 shadow-medium border border-border hover:shadow-strong transition-smooth">
                    <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="w-12 h-12 text-white" />
                    </div>
                    <h4 className="font-semibold text-lg mb-2 text-foreground">{member}</h4>
                    <p className="text-sm text-muted-foreground">Active Member</p>
                  </div>
                </div>
              ))}
              {/* Foundation Members */}
              {[
                "Balram Mishra", "Vijay Mishra", "Neelam Mishra", "Abhishek Mishra",
                "Mukesh Maurya", "Niraj Tiwari"
              ].concat([
                "Balram Mishra", "Vijay Mishra", "Neelam Mishra", "Abhishek Mishra",
                "Mukesh Maurya", "Niraj Tiwari"
              ]).map((member, index) => (
                <div key={`foundation-${index}`} className="flex-shrink-0 w-48 mx-4">
                  <div className="bg-card rounded-xl p-6 shadow-medium border border-border hover:shadow-strong transition-smooth">
                    <div className="w-24 h-24 bg-gradient-to-br from-success to-highlight rounded-full flex items-center justify-center mx-auto mb-4">
                      <Shield className="w-12 h-12 text-white" />
                    </div>
                    <h4 className="font-semibold text-lg mb-2 text-foreground">{member}</h4>
                    <p className="text-sm text-muted-foreground">Foundation Member</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
