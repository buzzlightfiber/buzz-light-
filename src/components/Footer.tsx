import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Wifi } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { label: "Home", path: "/" },
    { label: "Services", path: "/services" },
    { label: "About", path: "/about" },
    { label: "FAQ", path: "/faq" },
  ];

  const company = [
    { label: "About Us", path: "/about" },
    { label: "Contact", path: "/contact" },
    { label: "Careers", path: "#" },
    { label: "Blog", path: "#" },
  ];

  const legal = [
    { label: "Privacy Policy", path: "/privacy" },
    { label: "Terms & Conditions", path: "/terms" },
    { label: "Refund Policy", path: "/refund" },
    { label: "Disclaimer", path: "/disclaimer" },
  ];

  const services = [
    { label: "Cable Assistance", path: "/services" },
    { label: "Internet Guidance", path: "/services" },
    { label: "Streaming Support", path: "/services" },
    { label: "Setup Help", path: "/services" },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-background to-card border-t border-border/50">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img src="/logo.svg" alt="Buzz Light Assist Logo" className="w-12 h-12" />
              <span className="text-2xl font-bold gradient-text">Buzz Light Assist</span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-sm leading-relaxed">
              Your independent guide to cable, internet, and streaming assistance. Get the help you need without the hassle.
            </p>
            <div className="mb-6 space-y-2">
              <a href="tel:8333190063" className="flex items-center space-x-2 text-primary hover:text-accent transition-colors">
                <Phone className="w-4 h-4" />
                <span className="font-semibold">(833) 319-0063</span>
              </a>
              <a href="tel:8336190239" className="flex items-center space-x-2 text-primary hover:text-accent transition-colors">
                <Phone className="w-4 h-4" />
                <span className="font-semibold">(833) 619-0239</span>
              </a>
              <a href="mailto:buzzlightfiber@gmail.com" className="flex items-center space-x-2 text-primary hover:text-accent transition-colors">
                <Mail className="w-4 h-4" />
                <span>buzzlightassist@gmail.com</span>
              </a>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="#"
                className="p-2 glass-card rounded-lg hover:bg-primary/20 transition-all hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-primary" />
              </a>
              <a
                href="#"
                className="p-2 glass-card rounded-lg hover:bg-primary/20 transition-all hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-primary" />
              </a>
              <a
                href="#"
                className="p-2 glass-card rounded-lg hover:bg-primary/20 transition-all hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-primary" />
              </a>
              <a
                href="#"
                className="p-2 glass-card rounded-lg hover:bg-primary/20 transition-all hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-primary" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-foreground">Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.label}>
                  <Link
                    to={service.path}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-foreground">Company</h3>
            <ul className="space-y-2">
              {company.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-foreground">Legal</h3>
            <ul className="space-y-2">
              {legal.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-muted-foreground text-sm mb-2">
                © 2025 Buzz Light Assist. All rights reserved.
              </p>
              <p className="text-muted-foreground text-xs">
                Buzz Light Assist is an independent third-party service assistance startup. All trademarks belong to their respective owners.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              <Link to="/terms" className="text-muted-foreground hover:text-primary text-sm transition-colors whitespace-nowrap">
                Terms of Service
              </Link>
              <Link to="/privacy" className="text-muted-foreground hover:text-primary text-sm transition-colors whitespace-nowrap">
                Privacy Policy
              </Link>
              <Link to="/refund" className="text-muted-foreground hover:text-primary text-sm transition-colors whitespace-nowrap">
                Refund Policy
              </Link>
              <Link to="/disclaimer" className="text-muted-foreground hover:text-primary text-sm transition-colors whitespace-nowrap">
                Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
