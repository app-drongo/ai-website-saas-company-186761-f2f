'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Github, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'TechFlow',
  tagline: 'Streamline your business operations with intelligent automation and analytics',
  description:
    'Empowering businesses with cutting-edge SaaS solutions for the modern digital landscape.',

  // Company Links
  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
  ],

  // Legal Links
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],

  // Social Links
  socialLinks: [
    { platform: 'Twitter', href: 'https://twitter.com', icon: 'Twitter' },
    { platform: 'LinkedIn', href: 'https://linkedin.com', icon: 'Linkedin' },
  ],

  // Contact Info
  contactEmail: 'hello@techflow.com',
  contactPhone: '+1 (555) 123-4567',
  address: '123 Innovation Drive, Tech Valley, CA 94025',

  // Newsletter
  newsletterTitle: 'Stay Updated',
  newsletterDescription: 'Get the latest updates on our products and features.',
  newsletterPlaceholder: 'Enter your email',
  newsletterButtonText: 'Subscribe',

  // Copyright
  copyrightText: '© 2024 TechFlow. All rights reserved.',

  // CTA
  ctaTitle: 'Ready to get started?',
  ctaDescription: 'Join thousands of businesses already using our platform.',
  ctaButtonText: 'Start Free Trial',
  ctaButtonHref: '/signup',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleNavigation = (href: string) => {
    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      navigate(href);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter signup logic would go here
  };

  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'Twitter':
        return <Twitter className="h-5 w-5" />;
      case 'Linkedin':
        return <Linkedin className="h-5 w-5" />;
      case 'Github':
        return <Github className="h-5 w-5" />;
      default:
        return <Mail className="h-5 w-5" />;
    }
  };

  return (
    <section id="footer" className="bg-background text-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid gap-12 lg:grid-cols-4 md:grid-cols-2">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">
                  <span data-editable="companyName">{config.companyName}</span>
                </h3>
                <p className="text-muted-foreground mb-4">
                  <span data-editable="tagline">{config.tagline}</span>
                </p>
                <p className="text-sm text-muted-foreground max-w-md">
                  <span data-editable="description">{config.description}</span>
                </p>
              </div>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span data-editable="contactEmail">{config.contactEmail}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span data-editable="contactPhone">{config.contactPhone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span data-editable="address">{config.address}</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-6">Company</h4>
              <ul className="space-y-4">
                {config.companyLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground justify-start"
                      onClick={() => handleNavigation(link.href)}
                      data-editable-href={`companyLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                    </Button>
                  </li>
                ))}
              </ul>

              <h4 className="font-semibold mb-6 mt-8">Legal</h4>
              <ul className="space-y-4">
                {config.legalLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground justify-start"
                      onClick={() => handleNavigation(link.href)}
                      data-editable-href={`legalLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-semibold mb-6">
                <span data-editable="newsletterTitle">{config.newsletterTitle}</span>
              </h4>
              <p className="text-sm text-muted-foreground mb-6">
                <span data-editable="newsletterDescription">{config.newsletterDescription}</span>
              </p>

              <form
                onSubmit={handleNewsletterSubmit}
                className="space-y-4"
                data-form-id="6932934a4bdbd3fb91a25f70"
              >
                <input
                  type="email"
                  placeholder={config.newsletterPlaceholder}
                  className="w-full px-3 py-2 bg-background border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  required
                />
                <Button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <span data-editable="newsletterButtonText">{config.newsletterButtonText}</span>
                </Button>
              </form>

              {/* Social Links */}
              <div className="mt-8">
                <div className="flex gap-4">
                  {config.socialLinks.map((social, idx) => (
                    <Button
                      key={idx}
                      variant="ghost"
                      size="sm"
                      className="h-10 w-10 p-0 hover:bg-accent"
                      onClick={() => handleNavigation(social.href)}
                      data-editable-href={`socialLinks[${idx}].href`}
                      data-href={social.href}
                      aria-label={social.platform}
                    >
                      {getSocialIcon(social.icon)}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Bottom Section */}
        <div className="py-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* CTA */}
            <div className="flex-1">
              <div className="bg-card text-card-foreground p-6 rounded-lg border border-border">
                <h4 className="font-semibold mb-2">
                  <span data-editable="ctaTitle">{config.ctaTitle}</span>
                </h4>
                <p className="text-sm text-muted-foreground mb-4">
                  <span data-editable="ctaDescription">{config.ctaDescription}</span>
                </p>
                <Button
                  onClick={() => handleNavigation(config.ctaButtonHref)}
                  data-editable-href="ctaButtonHref"
                  data-href={config.ctaButtonHref}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <span data-editable="ctaButtonText">{config.ctaButtonText}</span>
                </Button>
              </div>
            </div>

            {/* Copyright */}
            <div className="lg:text-right">
              <p className="text-sm text-muted-foreground">
                <span data-editable="copyrightText">{config.copyrightText}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
