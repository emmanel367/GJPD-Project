/*
  What We Do Page
  GJPD Programmatic Areas
*/

import Layout from "@/components/Layout";
import { 
  Scale, 
  Shield, 
  FileText, 
  Users, 
  Leaf, 
  Gavel,
  CheckCircle2
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/* Focus areas data */
const focusAreas = [
  {
    icon: Scale,
    title: "Good Governance",
    description:
      "We promote ethical, transparent and participatory governance at national and sub-national levels, positioning the Church as a credible moral voice in public life.",
    activities: [
      "Civic education and policy dialogue",
      "Promotion of constitutionalism and rule of law",
      "Faith-based social accountability initiatives",
      "Engagement with Parliament, MDAs and local government",
      "Citizen participation in decision-making"
    ]
  },
  {
    icon: Shield,
    title: "Peace and Security",
    description:
      "We work to prevent violent conflict, address communal tensions and promote reconciliation and social cohesion.",
    activities: [
      "Conflict prevention and mediation",
      "Interfaith and intercultural dialogue",
      "Peace education initiatives",
      "Support for peaceful elections",
      "Security governance and Sahel cooperation"
    ]
  },
  {
    icon: FileText,
    title: "Research and Advocacy",
    description:
      "We conduct policy-oriented research that strengthens advocacy and promotes informed public debate rooted in Catholic Social Teaching.",
    activities: [
      "Policy research and analysis",
      "Position papers and briefs",
      "Public statements on national issues",
      "Strategic engagement with decision-makers",
      "Promotion of informed public discourse"
    ]
  },
  {
    icon: Users,
    title: "Youth Empowerment",
    description:
      "We invest in civic education, leadership formation and youth participation in governance and peacebuilding processes.",
    activities: [
      "Civic education for youth",
      "Values-based leadership formation",
      "Capacity-building programmes",
      "Partnerships with diocesan youth structures",
      "Youth engagement on unemployment"
    ]
  },
  {
    icon: Leaf,
    title: "Climate & Integral Ecology",
    description:
      "Inspired by Laudato Si’, we promote environmental protection, social justice and sustainable development through an integral ecology approach.",
    activities: [
      "Climate justice advocacy",
      "Environmental governance engagement",
      "Faith-based care for creation",
      "Climate resilience support",
      "Ethical advocacy in extractives"
    ]
  },
  {
    icon: Gavel,
    title: "Human Rights & Social Justice",
    description:
      "We promote the protection and realization of fundamental human rights, especially for the poor and vulnerable.",
    activities: [
      "Human rights advocacy",
      "Access to justice initiatives",
      "Public education on social protection",
      "Advocacy for women, children & migrants",
      "Engagement with state and non-state actors"
    ]
  }
];

const WhatWeDo = () => {
  return (
    <Layout>

      {/* Modern Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary py-16 md:py-24">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_20%,white,transparent_40%)]" />
        <div className="container relative text-center">
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-6">
            What We Do
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Advancing justice, peace, human dignity and integral human development 
            through governance reform, civic engagement and faith-driven advocacy.
          </p>
        </div>
      </section>

      {/* Section Intro */}
      <section className="py-8 md:py-12">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
              Our Programmatic Focus Areas
            </h2>
            <p className="text-muted-foreground">
              We work across interconnected pillars to strengthen democracy,
              protect human dignity and foster sustainable peace.
            </p>
          </div>

          {/* Modern Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {focusAreas.map((area, index) => (
              <Card
                key={index}
                className="group border border-border/50 bg-background/60 backdrop-blur-sm 
                          hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 
                          rounded-2xl"
              >
                <CardHeader>
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 
                                  group-hover:bg-primary group-hover:text-white 
                                  transition-colors duration-300">
                    <area.icon className="w-7 h-7 text-primary group-hover:text-white" />
                  </div>

                  <CardTitle className="text-xl font-semibold">
                    {area.title}
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {area.description}
                  </p>

                  <ul className="space-y-2 text-sm">
                    {area.activities.map((activity, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-primary mt-1" />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

    </Layout>
  );
};

export default WhatWeDo;