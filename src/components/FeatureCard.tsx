import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface FeatureCardProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  className?: string;
}

export function FeatureCard({ title, description, icon: Icon, className = '' }: FeatureCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Card className={`h-full bg-card/80 backdrop-blur-glass border-border/50 hover:border-primary/30 transition-all duration-300 group ${className}`}>
        <CardHeader className="pb-4">
          {Icon && (
            <div className="mb-4 inline-flex">
              <motion.div 
                className="p-3 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-lg border border-primary/20 group-hover:border-primary/40 transition-all duration-300"
                whileHover={{ rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <Icon className="h-6 w-6 text-primary" />
              </motion.div>
            </div>
          )}
          <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors duration-300">
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="pb-6">
          <CardDescription className="text-base leading-relaxed text-muted-foreground">
            {description}
          </CardDescription>
        </CardContent>
        
        {/* Subtle glow effect on hover */}
        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </Card>
    </motion.div>
  );
}