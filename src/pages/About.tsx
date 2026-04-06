/* About Page
  Organizational overview with mission, vision, values AND Team Section
*/

import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { ArrowRight, Target, Eye, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Sample Team Data
const teamMembers = [
  {
    id: 1,
    name: "Rev. Gabriel Justice Anokye",
    role: "Episcopal Chair",
    image: "anokye.jpeg",
  },
  {
    id: 2,
    name: "Rev. Fr Michal K. A. Quaicoe",
    role: "Director",
    image:"director.jpeg",
  },
  {
    id: 3,
    name: "Mr. Nana Nyarko Owusu",
    role: "Catholic Parliamentary Liaison Officer (CPLO) Coordinator / Programme Officer",
    image:"cplo-coordinator.jpeg",
  },
  {
    id: 4,
    name: "Ms. Shirley Ann Fiagome",
    role: "External Volunteer Resource Person",
    image:"shirley-ann.jpeg",
  },
  {
    id: 5,
    name: "Mr. Alex Balabe Wibonto",
    role: "IT Officer",
    image:"it-officer.png",
  },
  {  
    id: 6,
    name: "Ms. Dinah Johnson",
    role: " Administrative Assistant",
    image:"dinah-johnson.jpeg",
  },
  {
    id: 7,
    name: "Mr Joseph Dennis Mensah",
    role: " Volunteer Accounts Officer",
    image:"joseph-ennis.jpeg",
  },
  {
    id: 8,
    name: "Kingsley Owusu",
    role: "Asst.Programme Officer NSP",
    image:"program-officer-asst.jpeg",
  },
  {
    id: 9,
    name: "Ebenezer Boroh",
    role: " Asst.IT/Graphic Design",
    image:"graphic-designer.jpeg",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="bg-primary py-16 md:py-24">
        <div className="container text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-2">
            About Us
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Learn more about the Governance, Justice and Peace Directorate and
            our commitment to serving the Church and nation.
          </p>
        </div>
      </section>

      {/* Organizational Overview */}
      <section className="py-8 md:py-12" id="overview">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-title font-heading text-3xl font-bold text-foreground mb-2">
              Organizational Overview
            </h2>

            <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
              <p>
                The Governance, Justice, and Peace Directorate is an arm of the
                Ghana Catholic Bishops’ Conference, dedicated to advancing the
                principles of Catholic Social Teaching (CST) in fostering
                positive change in society through good governance, justice, and
                peace. The Directorate exists to enhance the influence of the
                Catholic Church in Ghana and promote the Church’s social mission
                by engaging the State, civil society, communities, and citizens
                to advance justice, peace, and the common good. Its work is
                grounded in Catholic Social Teaching, particularly the
                principles of human dignity, the common good, solidarity,
                subsidiarity, participation, and care for creation.
              </p>

              <p>
                Established in August 2007 as Dialogue and Advocacy for Good
                Governance (DAGG), the Directorate has been a leading force in
                promoting good governance and social justice in Ghanaian society
                from a faith-inspired perspective rooted in Catholic Social
                Teaching.
              </p>

              <p>
                On October 23, 2013, the Catholic Parliamentary Liaison Office
                (CPLO) was established as a unit of the Directorate to
                facilitate contact and dialogue between the Catholic Church and
                the country’s Legislature. The CPLO provides an avenue to
                influence public policy and contribute to shaping legislative
                developments for the common good.
              </p>

              <p>
                The Directorate facilitates and coordinates programmes of the
                Justice and Peace Commission (JPC) in Ghana and serves as the
                secretariat of the National Justice and Peace Commission. It
                collaborates with church structures such as Caritas Ghana;
                Catholic social action groups such as the Lawyers’ Guild and the
                Catholic Association of Media Practitioners, Ghana (CAMP-G);
                international organizations such as CRS Ghana and Konrad
                Adenauer Stiftung (KAS); as well as faith-based organizations,
                private institutions, and government agencies.
              </p>

              <p>Among other responsibilities, the Directorate:</p>

              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Facilitates the Church’s voice and values on civil society
                  platforms to promote transparency, accountability, and
                  stewardship in the management of public goods and service
                  delivery for the common good.
                </li>
                <li>
                  Provides training in governance and social justice to empower
                  citizens, especially young people.
                </li>
                <li>
                  Monitors and updates the Conference on governance, justice,
                  and peace matters in the country.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-8 md:py-12 bg-secondary" id="mission">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Mission */}
            <Card className="border-0 shadow-card">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
                  Our Mission
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be a powerful voice for good in Ghana, advocating for
                  justice, peace and responsible leadership, guided by the
                  values of the Catholic Church and especially the call to help
                  those most in need.
                </p>
              </CardContent>
            </Card>

            {/* Vision */}
            <Card className="border-0 shadow-card">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <Eye className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
                  Our Vision
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be a trusted thought leader advancing coordinated advocacy,
                  ethical governance and peace, and ranking among the nation’s
                  most effective ecclesial agents for justice by 2030.
                </p>
              </CardContent>
            </Card>

            {/* Core Values */}
            <Card className="border-0 shadow-card">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
                  Core Values
                </h3>
                <ul className="text-muted-foreground text-left space-y-2">
                  <li>• Integrity</li>
                  <li>• Justice and Fairness</li>
                  <li>• Peace and Harmony</li>
                  <li>• Transparency & Accountability</li>
                  <li>• Integrity and Accountability</li>
                  <li>• Partnership</li>
                  <li>• Inclusiveness</li>
                  <li>• Service to the Common Good</li>
                  <li>• Stewardship of Creation</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* NEW SECTION: Team Members */}
      <section className="py-8 md:py-12" id="team">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="font-heading text-3xl font-bold text-foreground mb-2">
              Meet Our Team
            </h2>
            <p className="text-muted-foreground">
              Dedicated leaders working together to serve our community and
              uphold our mission.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div key={member.id} className="group">
                <div className="mb-4 overflow-hidden rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 aspect-square flex items-center justify-center">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-center block group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-lg text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-primary font-medium text-sm mt-1">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-8 md:py-12 bg-gray-50" id="episcopal-committee">
        <div className="container">
          <h2 className="section-title section-title-center font-heading text-3xl font-bold text-foreground text-center mb-8">
            Explore More
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Button
              asChild
              variant="outline"
              className="h-auto py-6 group"
            >
              <Link
                to="/about/episcopal-committee"
                className="flex items-center justify-between"
              >
                <span className="font-medium">Episcopal Committee</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-auto py-6 group bg-white"
            >
              <Link
                to="/about/team"
                className="flex items-center justify-between"
              >
                <span className="font-medium">Full Team Directory</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-auto py-6 group bg-white"
            >
              <Link
                to="/what-we-do"
                className="flex items-center justify-between"
              >
                <span className="font-medium">What We Do</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
