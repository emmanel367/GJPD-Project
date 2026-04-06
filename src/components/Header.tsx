/* Header Component
  Improved navigation with smooth transitions, smart active states, and better accessibility.
*/

import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HashLink } from "react-router-hash-link";

/* Navigation menu structure */
const navigationItems = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "About Us",
    href: "/about",
    children: [
      { title: "Organizational Overview", href: "/about#overview" },
      { title: "Mission, Vision & Values", href: "/about#mission" },
      { title: "Our Team", href: "/about#team" },
      { title: "Episcopal Committee", href: "/about#episcopal-committee" },
    ],
  },
  {
    title: "What We Do",
    href: "/what-we-do",
  },
  {
    title: "Projects",
    href: "/projects",
  },
  {
    title: "Publications",
    href: "/publications",
    children: [
      { title: "Project Reports", href: "/publications#project-reports" },
      { title: "Annual Reports", href: "/publications#annual-reports" },
      { title: "Research Reports", href: "/publications#research-reports" },
      { title: "Newsletters", href: "/publications#newsletters" },
      { title: "Press Releases", href: "/publications#press-releases" },
    ],
  },
  {
    title: "Media",
    href: "/media",
    children: [
      { title: "Photo Gallery", href: "/media#photos" },
      { title: "Video Gallery", href: "/media#videos" },
      { title: "Documentaries", href: "/media#documentaries" },
    ],
  },
  {
    title: "Contact",
    href: "/contact",
  },
  {
    title: "Get Involved",
    href: "/get-involved",
    children: [
      { title: "Job Offers", href: "/get-involved/jobs" },
      { title: "Volunteer", href: "/get-involved/volunteer" },
      { title: "Internships", href: "/get-involved/internships" },
    ],
  },
];

const isHashHref = (href: string) => href.includes("#");

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  /* Add shadow on scroll */
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDropdown = (title: string) => {
    setActiveDropdown(activeDropdown === title ? null : title);
  };

  /* Active logic:
     - Home requires exact match
     - For normal routes: startsWith
     - For hash routes: compare pathname part only ("/about" from "/about#team")
  */
  const isActive = (href: string) => {
    const [pathOnly, hash] = href.split("#");

    // Home must match exactly
    if (pathOnly === "/") {
      return location.pathname === "/";
    }

    // If link has hash, match both pathname and hash
    if (hash) {
      return location.pathname === pathOnly && location.hash === `#${hash}`;
    }

    // Normal route match
    return location.pathname.startsWith(pathOnly);
  };


  // Use HashLink for hash URLs, Link for normal URLs
  const NavLink = ({
    to,
    children,
    className,
    onClick,
  }: {
    to: string;
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
  }) => {
    if (isHashHref(to)) {
      return (
        <HashLink smooth to={to} className={className} onClick={onClick}>
          {children}
        </HashLink>
      );
    }

    return (
      <Link to={to} className={className} onClick={onClick}>
        {children}
      </Link>
    );
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? "shadow-md" : ""
      }`}
    >
      {/* Main Navbar */}
      <nav className="bg-secondary  border-b border-border">
        <div className="container py-3 md:py-4">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-[45px] h-[45px] md:w-[50px] md:h-[50px] bg-primary rounded-full flex items-center justify-center overflow-hidden border-2 border-primary group-hover:border-primary/80 transition-colors">
                <img
                  src="gjpd-logo.jpeg"
                  alt="gjpd-logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <h1 className="font-heading text-sm md:text-base font-bold text-foreground leading-tight max-w-[200px] md:max-w-none">
                  Governance, Justice and <br className="sm:hidden" /> Peace
                  Directorate
                </h1>
                <span className="text-[10px] md:text-xs text-muted-foreground tracking-widest uppercase">
                  National Catholic Secretariat
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navigationItems.map((item) => (
                <div key={item.title} className="relative group">
                  <NavLink
                    to={item.href}
                    className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                      isActive(item.href)
                        ? "text-primary bg-primary/5"
                        : "text-foreground/80 hover:text-primary hover:bg-secondary"
                    }`}
                  >
                    <>
                      {item.title}
                      {item.children && (
                        <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
                      )}
                    </>
                  </NavLink>

                  {/* Desktop Dropdown */}
                  {item.children && (
                    <div className="absolute top-full left-0 pt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transform translate-y-2 group-hover:translate-y-0 transition-all duration-200 ease-out z-50">
                      <div className="bg-card border border-border rounded-lg shadow-lg overflow-hidden p-1">
                        {item.children.map((child) => (
                          <NavLink
                            key={child.href}
                            to={child.href}
                            className={`block px-4 py-2.5 text-sm rounded-md transition-colors ${
                              isActive(child.href)
                                ? "bg-primary/10 text-primary font-medium"
                                : "text-foreground hover:bg-secondary hover:text-primary"
                            }`}
                          >
                            {child.title}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Actions & Mobile Toggle */}
            <div className="flex items-center gap-3">
              <Button
                asChild
                className="hidden lg:inline-flex bg-primary hover:bg-primary/90 shadow-sm font-semibold"
              >
                <Link to="/donate">Donate Now</Link>
              </Button>

              <button
                className="lg:hidden p-2 rounded-md text-foreground hover:bg-secondary transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out border-b border-border bg-background ${
            isMobileMenuOpen ? "max-h-[85vh] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="container py-4 space-y-1 overflow-y-auto max-h-[80vh]">
            {navigationItems.map((item) => (
              <div
                key={item.title}
                className="border-b border-border/40 last:border-0 pb-1 mb-1"
              >
                {item.children ? (
                  <>
                    <button
                      onClick={() => toggleDropdown(item.title)}
                      className={`flex items-center justify-between w-full px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                        isActive(item.href) ? "text-primary" : "text-foreground"
                      }`}
                    >
                      {item.title}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          activeDropdown === item.title
                            ? "rotate-180 text-primary"
                            : "text-muted-foreground"
                        }`}
                      />
                    </button>

                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        activeDropdown === item.title
                          ? "max-h-96 opacity-100 mb-2"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="bg-secondary/30 rounded-lg mx-2 p-2 space-y-1">
                        {item.children.map((child) => (
                          <NavLink
                            key={child.href}
                            to={child.href}
                            className={`block px-4 py-2.5 text-sm rounded-md transition-colors ${
                              isActive(child.href)
                                ? "bg-primary/10 text-primary font-medium"
                                : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                            }`}
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {child.title}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <NavLink
                    to={item.href}
                    className={`block px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                      isActive(item.href)
                        ? "text-primary bg-primary/5"
                        : "text-foreground hover:bg-secondary"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.title}
                  </NavLink>
                )}
              </div>
            ))}

            <div className="pt-4 px-2 pb-6">
              <Button
                asChild
                className="w-full bg-primary hover:bg-primary/90 size-lg"
              >
                <Link to="/donate">Donate Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
