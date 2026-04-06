/* 
  Footer Component
  Dark footer with quick links, social media icons, and contact info
*/

import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, Linkedin } from "lucide-react";

/* Quick links for footer navigation */
const quickLinks = [
  { title: "About Us", href: "/about" },
  { title: "What We Do", href: "/what-we-do" },
  { title: "Publications", href: "/publications" },
  { title: "Media", href: "/media" },
  { title: "Contact", href: "/contact" },
  { title: "Donate", href: "/donate" },
];

/* Social media links */
const socialLinks = [
  { icon: Facebook, href: "https://facebook.com/people/Governance-Justice-and-Peace-Directorate-National-Catholic-Secretariat/61573714628361/", label: "Facebook" },
  { icon: Twitter, href: "https://x.com/gjpd_ncs?s=21", label: "Twitter" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Youtube, href: "https://youtube.com/@govjpd?si=Gy1RgJ1R5ZKxqOWn", label: "YouTube" },
  { icon: Linkedin, href: "https://gh.linkedin.com/company/the-governance-justice-and-peace-directorate-national-catholic-secretariat?trk", label: "Linkedin" },
];

const Footer = () => {
  return (
    <footer className="bg-footer text-footer-foreground">
      {/* Main footer content */}
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Organization Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-heading font-bold text-xl">
                  <img src="gjpd-logo.jpeg" alt="Logo" />
                </span>
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-white">
                  Governance, Justice, and Peace Directorate
                </h3>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              The Governance, Justice, and Peace Directorate is an arm of the Ghana Catholic Bishops’ 
              Conference, dedicated to advancing the principles of Catholic Social Teaching (CST) in 
              fostering positive change in society through good governance, justice and peace.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm hover:text-white transition-colors inline-block"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 text-primary flex-shrink-0" />
                <span className="text-sm">
                  Centenary House, National Catholic Secretariat, Adjacent CBG Bank, Shiashi
                  Kojo Botsio CL GA-237-3034
                  <br />
                  P. O. Box KA 9717
                  <br />
                  AIRPORT-ACCRA, GHANA
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <div className="flex flex-col text-sm">
                <a
                  href="tel:+233302123456"
                  className="text-sm hover:text-white transition-colors"
                >
                  +233 50 996 1161
                </a>
                <a
                  href="tel:+233302123456"
                  className="text-sm hover:text-white transition-colors"
                >
                  +233 30 395 7041 
                </a>
                <a
                  href="tel:+233302123456"
                  className="text-sm hover:text-white transition-colors"
                >
                  +233 53 878 8455
                </a>
                </div>
              </li>

              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <div className="flex flex-col text-sm">
                <a href="mailto:admin@govjustpeace.org" className="hover:text-white transition-colors">
                  admin@govjustpeace.org
                </a>
                <a href="mailto:director@govjustpeace.org" className="hover:text-white transition-colors">
                  director@govjustpeace.org
                </a>
                <a href="mailto:cplo@govjustpeace.org" className="hover:text-white transition-colors">
                cplo@govjustpeace.org
                </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-4">
              Follow Us
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
            <div className="mt-6">
              <h5 className="text-sm font-semibold text-white mb-2">
                Newsletter
              </h5>
              <p className="text-sm mb-3">
                Subscribe to our newsletter for updates
              </p>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 text-sm rounded-md bg-white/10 border border-white/20 placeholder:text-footer-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-md hover:bg-primary/90 transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="border-t border-white/10">
        <div className="container py-4 flex flex-col md:flex-row justify-between items-center gap-2">
          <p className="text-sm text-center md:text-left">
            © {new Date().getFullYear()} Governance, Justice and Peace
            Directorate. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
