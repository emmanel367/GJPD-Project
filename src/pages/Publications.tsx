/* 
  Publications Page
  Project Reports, Annual Reports, Research, Newsletters, Press Releases
*/

import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { FileText, Download, Calendar, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

/* Sample publications data */
const publicationsData = {
  projectReports: [
    { id: 1, title: "Catholic Education Enhancement Report 2025", date: "December 2025", type: "PDF" },
    { id: 2, title: "Healthcare Outreach Impact Assessment", date: "November 2025", type: "PDF" },
    { id: 3, title: "Youth Empowerment Mid-Term Evaluation", date: "October 2025", type: "PDF" },
  ],
  annualReports: [
    { id: 1, title: "GJPD Annual Report 2025", date: "January 2026", type: "PDF" },
    { id: 2, title: "GJPD Annual Report 2024", date: "January 2025", type: "PDF" },
    { id: 3, title: "GJPD Annual Report 2023", date: "January 2024", type: "PDF" },
  ],
  researchReports: [
    { id: 1, title: "State of Catholic Education in Ghana", date: "August 2025", type: "PDF" },
    { id: 2, title: "Youth Faith & Values Survey Report", date: "June 2025", type: "PDF" },
    { id: 3, title: "Healthcare Access in Rural Communities", date: "March 2025", type: "PDF" },
  ],
  newsletters: [
    { id: 1, title: "GJPD Newsletter - January 2026", date: "January 2026", type: "PDF" },
    { id: 2, title: "GJPD Newsletter - December 2025", date: "December 2025", type: "PDF" },
    { id: 3, title: "GJPD Newsletter - November 2025", date: "November 2025", type: "PDF" },
  ],
  pressReleases: [
    { id: 1, title: "Statement on National Unity and Peace", date: "January 15, 2026", type: "PDF" },
    { id: 2, title: "Christmas Message from the Bishops", date: "December 25, 2025", type: "PDF" },
    { id: 3, title: "Response to Climate Change Concerns", date: "November 10, 2025", type: "PDF" },
  ]
};

/* Publication card component */
const PublicationCard = ({ title, date, type }: { title: string; date: string; type: string }) => (
  <Card className="card-hover border-0 shadow-card">
    <CardContent className="p-6">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
          <FileText className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-foreground mb-1 line-clamp-2">{title}</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <Calendar className="w-4 h-4" />
            <span>{date}</span>
            <span className="text-xs bg-secondary px-2 py-0.5 rounded">{type}</span>
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="w-4 h-4" />
            Download
          </Button>
        </div>
      </div>
    </CardContent>
  </Card>
);

const Publications = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="bg-primary py-16 md:py-24">
        <div className="container text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Publications
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Access our reports, newsletters, press releases, and other official
            publications.
          </p>
        </div>
      </section>

      {/* Publications Tabs */}
      <section className="py-8 md:py-12" >
        <div className="container">
          <Tabs defaultValue="annual" className="w-full">
            <TabsList className="flex flex-wrap justify-center gap-2 mb-8 bg-transparent h-auto">
              <TabsTrigger id="annual-reports-tab"
                value="annual"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2"
              >
                Annual Reports
              </TabsTrigger>
              <TabsTrigger id="project-reports-tab"
                value="project"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2"
              >
                Project Reports
              </TabsTrigger>
              <TabsTrigger id="research-reports-tab"
                value="research"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2"
              >
                Research Reports
              </TabsTrigger>
              <TabsTrigger id="newsletters-tab"
                value="newsletters"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2"
              >
                Newsletters
              </TabsTrigger>
              <TabsTrigger id="press-releases-tab"
                value="press"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2"
              >
                Press Releases
              </TabsTrigger>
            </TabsList>

            <TabsContent value="annual" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                {publicationsData.annualReports.map((pub) => (
                  <PublicationCard key={pub.id} {...pub} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="project" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                {publicationsData.projectReports.map((pub) => (
                  <PublicationCard key={pub.id} {...pub} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="research" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                {publicationsData.researchReports.map((pub) => (
                  <PublicationCard key={pub.id} {...pub} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="newsletters" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                {publicationsData.newsletters.map((pub) => (
                  <PublicationCard key={pub.id} {...pub} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="press" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                {publicationsData.pressReleases.map((pub) => (
                  <PublicationCard key={pub.id} {...pub} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Subscribe CTA */}
      <section className="py-16 md:py-20 bg-secondary" id="annual-reports">
        <div className="container text-center">
          <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
            Stay Updated
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Subscribe to receive our latest publications and news directly to
            your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button className="bg-primary hover:bg-primary/90">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </Layout>
  );
};

export default Publications;
