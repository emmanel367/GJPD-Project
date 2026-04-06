/* 
  MissionSection Component
  Brief organizational mission statement section
*/

import { Heart, BookOpen, Users } from "lucide-react";

const MissionSection = () => {
  return (
    <section className="py-16 md:py-20 bg-secondary">
      <div className="container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Mission
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full mb-6" />
          <p className="text-lg text-muted-foreground leading-relaxed">
            To be a powerful voice for good in Ghana, advocating for justice, peace and responsible 
            leadership, guided by the values of the Catholic Church and especially the call to help 
            those most in need.
          </p>
        </div>

        {/* Mission Pillars */}
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {/* Faith Pillar */}
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
              Faith & Spirituality
            </h3>
            <p className="text-muted-foreground">
              Nurturing the spiritual growth of the faithful through sacraments, 
              prayer, and catechesis.
            </p>
          </div>

          {/* Education Pillar */}
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
              Education & Formation
            </h3>
            <p className="text-muted-foreground">
              Providing quality education that forms the whole person in 
              knowledge, skills, and values.
            </p>
          </div>

          {/* Service Pillar */}
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
              Social Services
            </h3>
            <p className="text-muted-foreground">
              Serving the poor and marginalized through healthcare, social 
              welfare, and community development.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
