/* 
  Get Involved Page
  Job Offers, Volunteer, Internship opportunities
*/

import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { Briefcase, Heart, GraduationCap, ArrowRight, MapPin, Clock, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

/* Sample job listings */
const jobs = [
  {
    id: 1,
    title: "Communications Officer",
    department: "Communications Department",
    location: "Accra",
    type: "Full-time",
    deadline: "February 15, 2026",
    description: "We are seeking a skilled Communications Officer to manage our media relations, social media, and public communications."
  },
  {
    id: 2,
    title: "Program Coordinator - Education",
    department: "Education Directorate",
    location: "Kumasi",
    type: "Full-time",
    deadline: "February 28, 2026",
    description: "Coordinate and oversee educational programs in the Ashanti Region, working with Catholic schools and institutions."
  },
  {
    id: 3,
    title: "Finance & Accounts Assistant",
    department: "Finance Department",
    location: "Accra",
    type: "Full-time",
    deadline: "February 10, 2026",
    description: "Support the finance team in maintaining accurate financial records and processing transactions."
  }
];

/* Volunteer opportunities */
const volunteerOpportunities = [
  {
    id: 1,
    title: "Youth Ministry Volunteer",
    commitment: "4 hours/week",
    location: "Various Parishes",
    description: "Help organize and facilitate youth programs, retreats, and faith formation activities."
  },
  {
    id: 2,
    title: "Healthcare Outreach Volunteer",
    commitment: "Weekend missions",
    location: "Rural Communities",
    description: "Join our medical mission teams providing healthcare services to underserved communities."
  },
  {
    id: 3,
    title: "Education Support Volunteer",
    commitment: "Flexible",
    location: "Catholic Schools",
    description: "Assist with tutoring, mentoring, and educational activities in Catholic schools."
  },
  {
    id: 4,
    title: "Events & Administration",
    commitment: "As needed",
    location: "National Secretariat, Accra",
    description: "Help with organizing events, conferences, and administrative support."
  }
];

/* Internship programs */
const internships = [
  {
    id: 1,
    title: "Communications Intern",
    duration: "3-6 months",
    location: "Accra",
    description: "Gain experience in media relations, content creation, and digital communications.",
    requirements: [
      "Current student or recent graduate in Communications/Journalism",
      "Strong writing skills",
      "Knowledge of social media platforms"
    ]
  },
  {
    id: 2,
    title: "Program Development Intern",
    duration: "3-6 months",
    location: "Accra",
    description: "Support program design, monitoring, and evaluation across various departments.",
    requirements: [
      "Background in Development Studies or related field",
      "Research and analytical skills",
      "Proficiency in MS Office"
    ]
  },
  {
    id: 3,
    title: "IT & Digital Services Intern",
    duration: "3-6 months",
    location: "Accra",
    description: "Support IT infrastructure, website management, and digital transformation initiatives.",
    requirements: [
      "IT or Computer Science background",
      "Web development knowledge",
      "Problem-solving skills"
    ]
  }
];

const GetInvolved = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="bg-primary py-16 md:py-24">
        <div className="container text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Get Involved
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Join us in serving the Church and community. Explore opportunities to make a difference.
          </p>
        </div>
      </section>

      {/* Opportunities Tabs */}
      <section className="py-8 md:py-12">
        <div className="container">
          <Tabs defaultValue="jobs" className="w-full">
            <TabsList className="flex justify-center gap-2 mb-8 bg-transparent h-auto">
              <TabsTrigger 
                value="jobs" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-3 gap-2"
              >
                <Briefcase className="w-4 h-4" />
                Job Offers
              </TabsTrigger>
              <TabsTrigger 
                value="volunteer"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-3 gap-2"
              >
                <Heart className="w-4 h-4" />
                Volunteer
              </TabsTrigger>
              <TabsTrigger 
                value="internships"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-3 gap-2"
              >
                <GraduationCap className="w-4 h-4" />
                Internships
              </TabsTrigger>
            </TabsList>

            {/* Job Listings */}
            <TabsContent value="jobs" className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="font-heading text-2xl font-bold text-foreground mb-2">
                  Current Openings
                </h2>
                <p className="text-muted-foreground">
                  Join our team and contribute to the mission of the Church in Ghana.
                </p>
              </div>
              
              <div className="space-y-4">
                {jobs.map((job) => (
                  <Card key={job.id} className="card-hover border-0 shadow-card">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="secondary">{job.type}</Badge>
                            <Badge variant="outline" className="text-accent border-accent">{job.department}</Badge>
                          </div>
                          <h3 className="font-heading text-xl font-semibold text-foreground mb-2">{job.title}</h3>
                          <p className="text-muted-foreground mb-3">{job.description}</p>
                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" /> {job.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" /> Deadline: {job.deadline}
                            </span>
                          </div>
                        </div>
                        <Button className="bg-primary hover:bg-primary/90 flex-shrink-0">
                          Apply Now
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Volunteer Opportunities */}
            <TabsContent value="volunteer" className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="font-heading text-2xl font-bold text-foreground mb-2">
                  Volunteer With Us
                </h2>
                <p className="text-muted-foreground">
                  Share your time and talents to serve those in need.
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                {volunteerOpportunities.map((opp) => (
                  <Card key={opp.id} className="card-hover border-0 shadow-card">
                    <CardHeader>
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-3">
                        <Heart className="w-6 h-6 text-accent" />
                      </div>
                      <CardTitle className="font-heading text-lg">{opp.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">{opp.description}</p>
                      <div className="space-y-2 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-primary" />
                          <span>{opp.commitment}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-primary" />
                          <span>{opp.location}</span>
                        </div>
                      </div>
                      <Button variant="outline" className="w-full">
                        Sign Up
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Internships */}
            <TabsContent value="internships" className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="font-heading text-2xl font-bold text-foreground mb-2">
                  Internship Programs
                </h2>
                <p className="text-muted-foreground">
                  Gain valuable experience while contributing to meaningful work.
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {internships.map((intern) => (
                  <Card key={intern.id} className="card-hover border-0 shadow-card">
                    <CardHeader>
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                        <GraduationCap className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle className="font-heading text-lg">{intern.title}</CardTitle>
                      <div className="flex gap-2 text-sm text-muted-foreground">
                        <span>{intern.duration}</span>
                        <span>•</span>
                        <span>{intern.location}</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">{intern.description}</p>
                      <div className="border-t border-border pt-4">
                        <h4 className="text-sm font-semibold text-foreground mb-2">Requirements:</h4>
                        <ul className="space-y-1">
                          {intern.requirements.map((req, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Button variant="outline" className="w-full mt-4">
                        Apply Now
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 md:py-20 bg-secondary">
        <div className="container text-center">
          <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
            Don't See What You're Looking For?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            We're always looking for passionate individuals to join our mission. 
            Send us your CV and let us know how you'd like to contribute.
          </p>
          <Button asChild className="bg-primary hover:bg-primary/90">
            <Link to="/contact">
              Contact Us
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default GetInvolved;
