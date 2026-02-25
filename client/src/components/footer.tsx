import { Link } from "wouter";
import { Mail, MapPin, Phone } from "lucide-react";
import { SiLinkedin, SiGithub, SiDribbble } from "react-icons/si";
import { FaXTwitter } from "react-icons/fa6";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Contact", href: "/contact" },
    ],
    services: [
      { label: "Web Design", href: "/services" },
      { label: "Web Development", href: "/services" },
      { label: "Branding", href: "/services" },
      { label: "UI/UX Design", href: "/services" },
    ],
  };

  const socialLinks = [
    { icon: SiLinkedin, href: "#", label: "LinkedIn" },
    { icon: FaXTwitter, href: "#", label: "Twitter" },
    { icon: SiGithub, href: "#", label: "GitHub" },
    { icon: SiDribbble, href: "#", label: "Dribbble" },
  ];

  return (
    <footer className="bg-gray-950 text-gray-100 mt-auto">
      <div className="h-px bg-gradient-to-r from-transparent via-violet-600 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4 md:mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 via-purple-600 to-blue-600" />
              <span className="text-lg sm:text-xl font-heading font-bold bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                AuraForge
              </span>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-4 md:mb-6">
              Forging digital experiences that captivate and convert. We create stunning websites for modern businesses.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-xl bg-gray-900 hover-elevate active-elevate-2 flex items-center justify-center text-gray-400 hover:text-violet-400 transition-colors"
                  aria-label={social.label}
                  data-testid={`link-social-${social.label.toLowerCase()}`}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-white mb-6">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>
                    <span className="text-gray-400 hover:text-violet-400 transition-colors text-sm cursor-pointer" data-testid={`link-footer-${link.label.toLowerCase()}`}>
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-white mb-6">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>
                    <span className="text-gray-400 hover:text-violet-400 transition-colors text-sm cursor-pointer">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-white mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-violet-400 mt-0.5 flex-shrink-0" />
                <a href="mailto:hello@auraforge.com" className="text-gray-400 hover:text-violet-400 transition-colors text-sm">
                  hello@auraforge.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-violet-400 mt-0.5 flex-shrink-0" />
                <a href="tel:+1234567890" className="text-gray-400 hover:text-violet-400 transition-colors text-sm">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-violet-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm">
                  San Francisco, CA
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {currentYear} AuraForge. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-500 hover:text-violet-400 transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-violet-400 transition-colors text-sm">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
