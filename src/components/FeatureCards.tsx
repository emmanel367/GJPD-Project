/* FeatureCards Component
  Three cards: Latest News, Upcoming Events, Live Stream
  Updated: Cards now have a distinct light background color.
*/

import { Link } from "react-router-dom";
import { Newspaper, Calendar, Video, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/* Sample news data */
const latestNews = [
  {
    id: 1,
    title: "Bishops Issue Pastoral Letter on National Unity",
    date: "January 15, 2026",
    excerpt:
      "The Catholic Bishops of Ghana call for peace and reconciliation...",
  },
  {
    id: 2,
    title: "New Catholic Hospital Opens in Tamale",
    date: "January 10, 2026",
    excerpt:
      "A state-of-the-art healthcare facility to serve the Northern Region...",
  },
];

/* Sample events data */
const upcomingEvents = [
  {
    id: 1,
    title: "National Prayer Day",
    date: "February 2, 2026",
    location: "Holy Spirit Cathedral, Accra",
  },
  {
    id: 2,
    title: "Youth Conference 2026",
    date: "March 15-17, 2026",
    location: "Kumasi, Ashanti Region",
  },
];

const FeatureCards = () => {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Latest News Card - Light Blue Background */}
          <Card className="card-hover border-0 shadow-card bg-blue-50/80">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                  <Newspaper className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="font-heading text-xl text-primary font-bold">
                  Latest News
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {latestNews.map((news) => (
                <div
                  key={news.id}
                  className="border-b border-primary/10 pb-4 last:border-0 last:pb-0"
                >
                  <p className="text-xs text-muted-foreground mb-1">
                    {news.date}
                  </p>
                  <h4 className="font-medium text-foreground mb-1 line-clamp-2 hover:text-primary transition-colors cursor-pointer">
                    {news.title}
                  </h4>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {news.excerpt}
                  </p>
                </div>
              ))}
              <Button
                asChild
                variant="ghost"
                className="w-full mt-4 group hover:bg-white/50"
              >
                <Link to="/publications/press-releases">
                  View All News
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Upcoming Events Card - Light Blue Background */}
          <Card className="card-hover border-0 shadow-card bg-blue-50/80">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="font-heading text-xl text-primary font-bold">
                  Upcoming Events
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="border-b border-primary/10 pb-4 last:border-0 last:pb-0"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-12 h-12 bg-white rounded-lg flex flex-col items-center justify-center shadow-sm">
                      <span className="text-xs text-muted-foreground uppercase font-bold">
                        {event.date.split(" ")[0].substring(0, 3)}
                      </span>
                      <span className="text-lg font-bold text-primary">
                        {event.date.split(" ")[1]?.replace(",", "")}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1 hover:text-primary transition-colors cursor-pointer">
                        {event.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {event.location}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              <Button
                asChild
                variant="ghost"
                className="w-full mt-4 group hover:bg-white/50"
              >
                <Link to="/events">
                  View All Events
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Live Stream Card - Light Accent/Orange Background */}
          <Card className="card-hover border-0 shadow-card bg-orange-50/80">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                  <Video className="w-5 h-5 text-accent" />
                </div>
                <CardTitle className="font-heading text-xl text-accent font-bold">
                  Live Stream
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="bg-white/60 rounded-lg aspect-video flex items-center justify-center mb-4 relative overflow-hidden border border-orange-100">
                {/* Fallback when no stream is live */}
                <div className="relative text-center p-4">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3 animate-pulse">
                    <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                      <Video className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground font-medium">
                    No live stream currently
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4 text-center">
                Watch our Masses, events, and special broadcasts live.
              </p>
              <Button
                asChild
                className="w-full bg-accent hover:bg-accent/90 text-white shadow-sm"
              >
                <Link to="/media/live">
                  <Video className="w-4 h-4 mr-2" />
                  Watch Live Channel
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;
