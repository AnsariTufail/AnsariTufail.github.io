import { Section } from './Section';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useTheme } from './ThemeProvider';
import { motion } from 'motion/react';
import { Palette, Sparkles, Zap } from 'lucide-react';

const colorSchemes = [
  { name: 'Blue', value: 'blue' as const, description: 'Professional and trustworthy', icon: Zap },
  { name: 'Purple', value: 'purple' as const, description: 'Creative and innovative', icon: Sparkles },
  { name: 'Green', value: 'green' as const, description: 'Natural and sustainable', icon: Palette },
  { name: 'Orange', value: 'orange' as const, description: 'Energetic and bold', icon: Zap },
  { name: 'Pink', value: 'pink' as const, description: 'Playful and modern', icon: Sparkles },
];

export function ThemeShowcase() {
  const { colorScheme, setColorScheme } = useTheme();

  return (
    <Section className="relative">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent-purple/5 rounded-3xl" />
      
      <div className="relative text-center mb-12 md:mb-16">
        <motion.h2 
          className="mb-4 text-3xl md:text-4xl lg:text-5xl bg-gradient-to-r from-foreground via-primary to-accent-cyan bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Color Schemes
        </motion.h2>
        <motion.p 
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Choose from multiple color schemes that adapt perfectly to both light and dark modes.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-12">
        {colorSchemes.map((scheme, index) => {
          const Icon = scheme.icon;
          const isActive = colorScheme === scheme.value;
          
          return (
            <motion.div
              key={scheme.value}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <Card 
                className={`cursor-pointer bg-card/80 backdrop-blur-glass border-border/50 hover:border-primary/50 transition-all duration-300 group relative overflow-hidden ${
                  isActive ? 'border-primary/50 ring-2 ring-primary/20' : ''
                }`}
                onClick={() => setColorScheme(scheme.value)}
              >
                {/* Gradient background preview */}
                <div className="absolute inset-0 opacity-10">
                  <div className={`w-full h-full bg-gradient-to-br theme-${scheme.value}`} />
                </div>
                
                <CardHeader className="relative pb-2">
                  {isActive && (
                    <Badge className="absolute top-2 right-2 gradient-primary text-white border-0">
                      Active
                    </Badge>
                  )}
                  <div className="mb-3 inline-flex">
                    <motion.div 
                      className="p-3 bg-gradient-to-br from-primary/20 to-accent-purple/20 rounded-lg border border-primary/20 group-hover:border-primary/40 transition-all duration-300"
                      whileHover={{ rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Icon className="h-5 w-5 text-primary" />
                    </motion.div>
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors duration-300">
                    {scheme.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative pb-6">
                  <CardDescription className="text-sm leading-relaxed text-muted-foreground mb-4">
                    {scheme.description}
                  </CardDescription>
                  
                  {/* Color preview dots */}
                  <div className="flex gap-2">
                    <div className="w-4 h-4 rounded-full bg-primary border border-border/30" />
                    <div className="w-4 h-4 rounded-full bg-accent-purple border border-border/30" />
                    <div className="w-4 h-4 rounded-full bg-accent-cyan border border-border/30" />
                  </div>
                </CardContent>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Interactive demo section */}
      {/* <motion.div 
        className="text-center bg-card/40 backdrop-blur-glass rounded-2xl p-8 border border-border/30"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        viewport={{ once: true }}
      >
        <h3 className="mb-4 text-2xl text-foreground">Interactive Components</h3>
        <p className="mb-6 text-muted-foreground">
          See how the current color scheme affects different UI components
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 mb-6">
          <Button className="gradient-primary text-white border-0 hover:scale-105 transition-all duration-300">
            Primary Action
          </Button>
          <Button className="gradient-secondary text-white border-0 hover:scale-105 transition-all duration-300">
            Secondary
          </Button>
          <Button 
            variant="outline" 
            className="border-primary/30 text-foreground bg-card/80 backdrop-blur-glass hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
          >
            Outline
          </Button>
        </div>
        
        <div className="flex flex-wrap justify-center gap-2">
          <Badge className="gradient-primary text-white border-0">Featured</Badge>
          <Badge variant="outline" className="border-primary/30 text-primary">New</Badge>
          <Badge variant="secondary" className="bg-secondary text-secondary-foreground">Beta</Badge>
        </div>
      </motion.div> */}
    </Section>
  );
}