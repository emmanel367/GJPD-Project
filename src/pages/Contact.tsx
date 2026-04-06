/* 
  Contact Page
  Location, Email, Social Media, Phone contacts
*/

import Layout from "@/components/Layout";
import { MapPin, Mail, Phone, Clock, Facebook, Twitter, Instagram, Youtube, Linkedin, Send } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";


const Contact = () => {
  return (
    <Layout>
      {/* Page Header */}
      <section className="bg-primary py-16 md:py-24">
        <div className="container text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Get in touch with the Ghana Catholic Bishops' Conference. We'd love
            to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-8 md:py-12">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Details */}
            <div>
              <h2 className="section-title font-heading text-3xl font-bold text-foreground mb-8">
                Get In Touch
              </h2>

              <div className="space-y-6">
                {/* Location */}
                <Card className="border-0 shadow-card">
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">
                        Our Location
                      </h3>
                      <p className="text-muted-foreground">
                        Centenary House, National Catholic Secretariat, Adjacent CBG Bank, Shiashi
                        Kojo Botsio CL GA-237-3034
                        <br />
                        P.O. Box KA 9712
                        <br />
                        AIRPORT - ACCRA, GHANA
                        <br />
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Email */}
                <Card className="border-0 shadow-card">
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-foreground mb-1">
                        Email Address
                      </h3>
                      <div className="text-muted-foreground flex flex-col gap-1">
                        <a
                          href="mailto:admin@govjustpeace.org"
                          className="hover:text-primary transition-colors"
                        >
                          admin@govjustpeace.org, 
                        </a>

                        <a
                          href="mailto:director@govjustpeace.org"
                          className="hover:text-primary transition-colors">
                            director@govjustpeace.org      
                        </a>
                        
                        <a
                          href="mailto:communications@gcbc.org.gh"
                          className="hover:text-primary transition-colors">
                            cplo@govjustpeace.org      
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Phone */}
                <Card className="border-0 shadow-card">
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">
                        Phone Numbers
                      </h3>
                      <div className="text-muted-foreground flex flex-col gap-1">
                        <a
                          href="tel:+233509961161"
                          className="hover:text-primary transition-colors">
                            +233 50 996 1161
                        </a>
                        <a
                          href="tel:+233244123456"
                          className="hover:text-primary transition-colors">
                          +233 30 395 7041                  
                        </a>
                        <a
                          href="tel:+233538788455"
                          className="hover:text-primary transiton-colors">
                            +233 53 878 8455
                          </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Office Hours */}
                <Card className="border-0 shadow-card">
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">
                        Office Hours
                      </h3>
                      <p className="text-muted-foreground">
                        Monday - Friday: 9:00 AM - 4:00 PM
                        Sunday: Closed
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Social Media */}
                <div className="pt-4">
                  <h3 className="font-semibold text-foreground mb-4">
                    Follow Us
                  </h3>
                  <div className="flex gap-3">
                    {/* Facebook */}
                    <a
                      href="https://facebook.compeople/Governance-Justice-and-Peace-Directorate-National-Catholic-Secretariat/61573714628361/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>

                    {/* Twitter */}
                    <a
                      href="https://twitter.com/gjpd_ncs?s=21"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                      <Twitter className="w-5 h-5" />
                    </a>

                    {/* Instagram */}
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>

                    {/* Youtube */}
                    <a
                      href="https://youtube.com/@govjpd?si=Gy1RgJ1R5ZKxqOWn"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                      <Youtube className="w-5 h-5" />
                    </a>

                    {/* LinkedIn - Added Here */}
                    <a
                      href="https://gh.linkedin.com/company/the-governance-justice-and-peace-directorate-national-catholic-secretariat?trk"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="border-0 shadow-elevated">
                <CardHeader>
                  <CardTitle className="font-heading text-2xl">
                    Send Us a Message
                  </CardTitle>
                  <p className="text-muted-foreground">
                    Fill out the form below and we'll get back to you as soon as
                    possible.
                  </p>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" placeholder="Edwin" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" placeholder="Anim" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number </Label>
                      <Input id="phone" placeholder="+233 -- --- ----" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input id="subject" placeholder="How can we help you?" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Write your message here..."
                        rows={5}
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary/90"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="pb-16 md:pb-20">
        <div className="container">
          <div className="rounded-xl overflow-hidden shadow-card h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d665.2293410930912!2d-0.1782719113322354!3d5.625954284419869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9b72be1802f9%3A0x598128c80c5226b9!2sNational%20Catholic%20Secretariat!5e0!3m2!1sen!2sgh!4v1772636427876!5m2!1sen!2sgh"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="National Catholic Secretariat Location"
            />
        </div>
      </div>
    </section>
    </Layout>
  );
};

export default Contact;
