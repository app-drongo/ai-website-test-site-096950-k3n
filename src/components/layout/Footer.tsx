'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'Test Site',
  tagline: 'Streamlined testing solutions for developers who value efficiency and precision.',
  copyright: '© 2024 Test Site. All rights reserved.',

  // Product Links
  productTitle: 'Product',
  productLinks: [
    { label: 'Testing Suite', href: '/testing-suite' },
    { label: 'API Tools', href: '/api-tools' },
    { label: 'Integration Hub', href: '/integrations' },
  ],

  // Company Links
  companyTitle: 'Company',
  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
  ],

  // Developer Resources
  developersTitle: 'Developers',
  developerLinks: [
    { label: 'Documentation', href: '/docs' },
    { label: 'API Reference', href: '/api' },
    { label: 'GitHub', href: 'https://github.com' },
  ],

  // Social Links
  socialTitle: 'Connect',
  githubHref: 'https://github.com',
  twitterHref: 'https://twitter.com',
  linkedinHref: 'https://linkedin.com',

  // Legal Links
  privacyHref: '/privacy',
  termsHref: '/terms',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      navigate(href);
    }
  };

  return (
    <footer id="footer" className="bg-muted text-muted-foreground border-t border-border">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              <span data-editable="companyName">{config.companyName}</span>
            </h3>
            <p className="text-sm leading-relaxed mb-6">
              <span data-editable="tagline">{config.tagline}</span>
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleLinkClick(config.githubHref)}
                data-editable-href="githubHref"
                data-href={config.githubHref}
                className="p-2 hover:bg-accent hover:text-accent-foreground"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleLinkClick(config.twitterHref)}
                data-editable-href="twitterHref"
                data-href={config.twitterHref}
                className="p-2 hover:bg-accent hover:text-accent-foreground"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleLinkClick(config.linkedinHref)}
                data-editable-href="linkedinHref"
                data-href={config.linkedinHref}
                className="p-2 hover:bg-accent hover:text-accent-foreground"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">
              <span data-editable="productTitle">{config.productTitle}</span>
            </h4>
            <ul className="space-y-3">
              {config.productLinks.map((link, idx) => (
                <li key={idx}>
                  <Button
                    variant="ghost"
                    onClick={() => handleLinkClick(link.href)}
                    data-editable-href={`productLinks[${idx}].href`}
                    data-href={link.href}
                    className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground justify-start"
                  >
                    <span data-editable={`productLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">
              <span data-editable="companyTitle">{config.companyTitle}</span>
            </h4>
            <ul className="space-y-3">
              {config.companyLinks.map((link, idx) => (
                <li key={idx}>
                  <Button
                    variant="ghost"
                    onClick={() => handleLinkClick(link.href)}
                    data-editable-href={`companyLinks[${idx}].href`}
                    data-href={link.href}
                    className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground justify-start"
                  >
                    <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Developer Resources */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">
              <span data-editable="developersTitle">{config.developersTitle}</span>
            </h4>
            <ul className="space-y-3">
              {config.developerLinks.map((link, idx) => (
                <li key={idx}>
                  <Button
                    variant="ghost"
                    onClick={() => handleLinkClick(link.href)}
                    data-editable-href={`developerLinks[${idx}].href`}
                    data-href={link.href}
                    className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground justify-start"
                  >
                    <span data-editable={`developerLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-sm text-muted-foreground">
            <span data-editable="copyright">{config.copyright}</span>
          </p>

          <div className="flex space-x-6">
            <Button
              variant="ghost"
              onClick={() => handleLinkClick(config.privacyHref)}
              data-editable-href="privacyHref"
              data-href={config.privacyHref}
              className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground"
            >
              Privacy Policy
            </Button>
            <Button
              variant="ghost"
              onClick={() => handleLinkClick(config.termsHref)}
              data-editable-href="termsHref"
              data-href={config.termsHref}
              className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground"
            >
              Terms of Service
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
