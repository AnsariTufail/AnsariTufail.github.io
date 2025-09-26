import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Container } from './Container';
import { Button } from './ui/button';
import { ThemeToggle } from './ThemeToggle';
import { Menu, X } from 'lucide-react';
import { motion } from 'motion/react';

interface NavItem {
  label: string;
  href: string;
}

interface NavbarProps {
  logo?: string;
  items?: NavItem[];
  className?: string;
}

const defaultItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar({ logo = 'Tufail Ansari', items = defaultItems, className = '' }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={`bg-card/80 backdrop-blur-glass border-b border-border/50 sticky top-0 z-50 theme-transition ${className}`}>
      <Container>
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <motion.h2 
              className="text-xl font-semibold bg-gradient-to-r from-primary via-accent-purple to-accent-cyan bg-clip-text text-transparent theme-transition"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              {logo}
            </motion.h2>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-2">
              {items.map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  end
                  className={({ isActive }) => `
                    relative px-4 py-2 rounded-lg transition-all duration-300 group
                    ${isActive 
                      ? 'text-primary-foreground bg-gradient-to-r from-primary/90 to-accent-purple/90 shadow-lg' 
                      : 'text-foreground/80 hover:text-foreground hover:bg-card/90 hover:shadow-md'}
                  `}
                >
                  {({ isActive }) => (
                    <>
                      <span className="relative z-10 font-medium">{item.label}</span>

                      {/* Hover background highlight */}
                      {!isActive && (
                        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/10 to-accent-purple/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      )}

                      {/* Hover bottom border */}
                      {!isActive && (
                        <motion.div 
                          className="absolute bottom-0 left-1/2 h-0.5 bg-gradient-to-r from-primary to-accent-cyan"
                          initial={{ width: 0, x: '-50%' }}
                          whileHover={{ width: '80%' }}
                          transition={{ duration: 0.3 }}
                        />
                      )}

                      {/* Active state glow effect */}
                      {isActive && (
                        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/20 to-accent-purple/20 blur-sm -z-10" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Desktop Controls */}
          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            <Button className="gradient-primary text-white border-0 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
              Download CV
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              className="text-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300"
            >
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.div>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={false}
          animate={{ 
            height: isOpen ? 'auto' : 0, 
            opacity: isOpen ? 1 : 0 
          }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="md:hidden overflow-hidden"
        >
          <div className="px-2 pt-4 pb-6 space-y-2 border-t border-border/50 bg-card/90 backdrop-blur-glass">
            {items.map((item, index) => (
              <NavLink
                key={item.href}
                to={item.href}
                end
                className={({ isActive }) => `
                  relative w-full px-4 py-3 rounded-lg text-left transition-all duration-300 group
                  ${isActive 
                    ? 'text-primary-foreground bg-gradient-to-r from-primary/90 to-accent-purple/90 shadow-lg' 
                    : 'text-foreground/80 hover:text-foreground hover:bg-card/90 hover:shadow-md'}
                `}
                onClick={() => setIsOpen(false)}
              >
                {({ isActive }) => (
                  <>
                    <span className="relative z-10 font-medium">{item.label}</span>
                    
                    {!isActive && (
                      <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/10 to-accent-purple/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    )}

                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-gradient-to-b from-primary to-accent-cyan rounded-full" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
            
            <div className="pt-8">
              <Button className="w-full gradient-primary text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                Download CV
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </nav>
  );
}
