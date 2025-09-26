import { Section } from './Section';
import { FeatureCard } from './FeatureCard';
import { Smartphone, Zap, Shield, Users } from 'lucide-react';

interface Feature {
  title: string;
  description: string;
  icon: any;
}

interface FeaturesProps {
  title?: string;
  description?: string;
  features?: Feature[];
  className?: string;
}

const defaultFeatures: Feature[] = [
  {
    title: 'Responsive Design',
    description: 'Built mobile-first with flexible layouts that work perfectly on all devices and screen sizes.',
    icon: Smartphone,
  },
  {
    title: 'Lightning Fast',
    description: 'Optimized performance with modern React patterns and efficient Tailwind CSS.',
    icon: Zap,
  },
  {
    title: 'Secure by Default',
    description: 'Built with security best practices and modern web standards in mind.',
    icon: Shield,
  },
  {
    title: 'Team Friendly',
    description: 'Designed for collaboration with consistent patterns and comprehensive documentation.',
    icon: Users,
  },
];

export function Features({
  title = 'Powerful Features',
  description = 'Everything you need to build modern web applications with confidence.',
  features = defaultFeatures,
  className = ''
}: FeaturesProps) {
  return (
    <Section className={className}>
      {/* Header */}
      <div className="text-center mb-12 md:mb-16">
        <h2 className="mb-4 text-3xl md:text-4xl lg:text-5xl">
          {title}
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          {description}
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            title={feature.title}
            description={feature.description}
            icon={feature.icon}
          />
        ))}
      </div>
    </Section>
  );
}