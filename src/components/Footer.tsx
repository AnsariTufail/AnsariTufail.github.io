import { Container } from './Container';
import { Separator } from './ui/separator';

interface FooterLink {
  label: string;
  href: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

interface FooterProps {
  logo?: string;
  description?: string;
  sections?: FooterSection[];
  bottomLinks?: FooterLink[];
  className?: string;
}

const defaultSections: FooterSection[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#' },
      { label: 'Pricing', href: '#' },
      { label: 'Documentation', href: '#' },
      { label: 'API Reference', href: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Community', href: '#' },
      { label: 'Help Center', href: '#' },
      { label: 'Status', href: '#' },
      { label: 'Security', href: '#' },
    ],
  },
];

const defaultBottomLinks: FooterLink[] = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Cookie Policy', href: '#' },
];

export function Footer({
  logo = 'Logo',
  description = 'Building the future of web development with modern tools and best practices.',
  sections = defaultSections,
  bottomLinks = defaultBottomLinks,
  className = ''
}: FooterProps) {
  return (
    <footer className={`bg-card/60 backdrop-blur-glass border-t border-border/50 relative ${className}`}>
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
      
      <Container className="relative">
        {/* Main Footer Content */}
        <div className="py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <h3 className="mb-4 bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
                {logo}
              </h3>
              <p className="text-muted-foreground max-w-md leading-relaxed">
                {description}
              </p>
            </div>

            {/* Links Sections */}
            {sections.map((section, index) => (
              <div key={index}>
                <h4 className="mb-4 text-foreground">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.href}
                        className="text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Separator className="bg-border/30" />

        {/* Bottom Footer */}
        <div className="py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2025 Design System. All rights reserved.
          </p>
          <div className="flex gap-6">
            {bottomLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}