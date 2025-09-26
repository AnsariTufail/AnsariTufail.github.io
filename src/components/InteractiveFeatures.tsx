import { useState } from 'react';
import { Section } from './Section';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';
import { 
  Smartphone, 
  Palette, 
  Code2, 
  Zap, 
  Globe, 
  Layers,
  Responsive,
  Search,
  Shield
} from 'lucide-react';

interface Skill {
  id: string;
  icon: React.ElementType;
  title: string;
  description: string;
  features: string[];
  gradient: string;
  selectedGradient: string;
  iconColor: string;
  selectedIconColor: string;
}

export function InteractiveFeatures() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>('responsive');

  const skills: Skill[] = [
    {
      id: 'responsive',
      icon: Smartphone,
      title: 'Responsive Design',
      description: 'Creating fluid, mobile-first designs that work seamlessly across all devices.',
      features: ['Mobile-First Approach', 'Flexible Grid Systems', 'Adaptive Images', 'Touch-Friendly UI'],
      gradient: 'from-accent-blue/20 to-accent-cyan/20',
      selectedGradient: 'from-accent-blue to-accent-cyan',
      iconColor: 'text-accent-blue',
      selectedIconColor: 'text-white'
    },
    {
      id: 'uiux',
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Crafting intuitive user interfaces with focus on user experience and accessibility.',
      features: ['User-Centered Design', 'Wireframing & Prototyping', 'Design Systems', 'Accessibility'],
      gradient: 'from-accent-pink/20 to-accent-purple/20',
      selectedGradient: 'from-accent-pink to-accent-purple',
      iconColor: 'text-accent-pink',
      selectedIconColor: 'text-white'
    },
    {
      id: 'react',
      icon: Code2,
      title: 'React.js',
      description: 'Building dynamic, component-based applications with modern React patterns.',
      features: ['Hooks & Context', 'Component Libraries', 'State Management', 'TypeScript'],
      gradient: 'from-primary/20 to-accent-purple/20',
      selectedGradient: 'from-primary to-accent-purple',
      iconColor: 'text-primary',
      selectedIconColor: 'text-white'
    },
    {
      id: 'performance',
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Ensuring fast loading times and smooth user interactions for optimal UX.',
      features: ['Code Splitting', 'Lazy Loading', 'Bundle Optimization', 'Core Web Vitals'],
      gradient: 'from-accent-cyan/20 to-accent-blue/20',
      selectedGradient: 'from-accent-cyan to-accent-blue',
      iconColor: 'text-accent-cyan',
      selectedIconColor: 'text-white'
    },
    {
      id: 'modern',
      icon: Globe,
      title: 'Modern Web Technologies',
      description: 'Leveraging cutting-edge tools and frameworks for scalable applications.',
      features: ['Next.js & Vite', 'TypeScript', 'Tailwind CSS', 'Modern APIs'],
      gradient: 'from-accent-purple/20 to-primary/20',
      selectedGradient: 'from-accent-purple to-primary',
      iconColor: 'text-accent-purple',
      selectedIconColor: 'text-white'
    },
    {
      id: 'architecture',
      icon: Layers,
      title: 'Frontend Architecture',
      description: 'Structuring scalable, maintainable codebases with best practices.',
      features: ['Component Architecture', 'Design Patterns', 'Testing Strategies', 'Documentation'],
      gradient: 'from-accent-blue/20 to-accent-purple/20',
      selectedGradient: 'from-accent-blue to-accent-purple',
      iconColor: 'text-accent-blue',
      selectedIconColor: 'text-white'
    }
  ];

  return (
    <Section className="relative">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent-purple/5 rounded-3xl" />
      
      <div className="relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2 
            className="mb-4 text-3xl md:text-4xl lg:text-5xl bg-gradient-to-r from-foreground via-primary to-accent-cyan bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Frontend Expertise
          </motion.h2>
          <motion.p 
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Click on each skill to explore my areas of specialization and core competencies.
          </motion.p>
        </div>

        {/* Interactive Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {skills.map((skill, index) => {
            const isSelected = selectedSkill === skill.id;
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card 
                  className={`
                    cursor-pointer transition-all duration-500 h-full
                    ${isSelected 
                      ? 'bg-gradient-to-br ' + skill.selectedGradient + ' border-transparent shadow-2xl transform scale-105 glow-primary' 
                      : 'bg-card/80 backdrop-blur-glass border-border/50 hover:border-primary/30'
                    }
                  `}
                  onClick={() => setSelectedSkill(selectedSkill === skill.id ? null : skill.id)}
                >
                  <CardHeader>
                    <div className={`mb-4 inline-flex p-4 rounded-xl border transition-all duration-500 ${
                      isSelected 
                        ? 'bg-white/20 border-white/30 scale-110' 
                        : `bg-gradient-to-br ${skill.gradient} border-border/20`
                    }`}>
                      <skill.icon className={`h-8 w-8 transition-colors duration-500 ${
                        isSelected ? skill.selectedIconColor : skill.iconColor
                      }`} />
                    </div>
                    <CardTitle className={`transition-colors duration-500 ${
                      isSelected ? 'text-white' : 'group-hover:text-primary'
                    }`}>
                      {skill.title}
                    </CardTitle>
                    <CardDescription className={`leading-relaxed transition-colors duration-500 ${
                      isSelected ? 'text-white/90' : ''
                    }`}>
                      {skill.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {skill.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <div className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${
                            isSelected ? 'bg-white/80' : 'bg-primary/60'
                          }`} />
                          <span className={`text-sm transition-colors duration-500 ${
                            isSelected ? 'text-white/90' : 'text-muted-foreground'
                          }`}>
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                    
                    {/* Selected indicator */}
                    {isSelected && (
                      <motion.div 
                        className="mt-4 flex items-center justify-center"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                          Selected
                        </Badge>
                      </motion.div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Skills Summary */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-muted-foreground mb-6">
            {selectedSkill 
              ? `Exploring: ${skills.find(s => s.id === selectedSkill)?.title}` 
              : 'Click on any skill above to learn more about my expertise'
            }
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <Badge variant="outline" className="border-primary/30 text-primary">
              6+ Skills
            </Badge>
            <Badge variant="outline" className="border-accent-cyan/30 text-accent-cyan">
              Modern Stack
            </Badge>
            <Badge variant="outline" className="border-accent-purple/30 text-accent-purple">
              Best Practices
            </Badge>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}