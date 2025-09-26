import React from 'react';
import { useState } from 'react';
import { Section } from '../components/Section';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { motion } from 'motion/react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send,
  CheckCircle,
  MessageSquare,
  User,
  AtSign
} from 'lucide-react';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after success message
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const contactDetails = [
    {
      icon: MapPin,
      title: "Address",
      details: ["123 Developer Street", "Tech Valley, CA 94000", "United States"],
      gradient: "from-accent-blue/20 to-accent-cyan/20",
      iconColor: "text-accent-blue"
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["+1 (555) 123-4567"],
      gradient: "from-primary/20 to-accent-purple/20",
      iconColor: "text-primary"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["hello@developer.com", "projects@developer.com"],
      gradient: "from-accent-cyan/20 to-accent-blue/20",
      iconColor: "text-accent-cyan"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Monday - Friday: 9:00 AM - 6:00 PM", "Saturday: 10:00 AM - 4:00 PM", "Sunday: Closed"],
      gradient: "from-accent-pink/20 to-accent-purple/20",
      iconColor: "text-accent-pink"
    }
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden theme-transition">
      {/* Hero Section */}
      <Section className="relative overflow-hidden pt-20 md:pt-32">
        {/* Background gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20" />
        
        <div className="relative text-center max-w-4xl mx-auto">
          {/* Hero Badge */}
          <motion.div 
            className="mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="gradient-primary text-white border-0 px-6 py-3 text-sm md:text-base rounded-full">
              Get In Touch
            </Badge>
          </motion.div>

          {/* Hero Title */}
          <motion.h1 
            className="mb-6 text-4xl md:text-6xl lg:text-7xl bg-gradient-to-r from-foreground via-primary to-accent-cyan bg-clip-text text-transparent leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Contact Us
          </motion.h1>

          {/* Hero Description */}
          <motion.p 
            className="mb-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Ready to bring your project to life? Let's discuss your ideas and create something amazing together.
          </motion.p>

          {/* Floating decorative elements */}
          <motion.div
            className="absolute -top-10 -right-10 w-20 h-20 rounded-full bg-gradient-to-r from-accent-pink/20 to-accent-purple/20 blur-xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          <motion.div
            className="absolute -bottom-10 -left-10 w-16 h-16 rounded-full bg-gradient-to-r from-accent-cyan/20 to-accent-blue/20 blur-xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
      </Section>

      {/* Main Contact Section */}
      <Section className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent-purple/5 rounded-3xl" />
        
        <div className="relative">
          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            
            {/* Contact Form - Left Column */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="bg-card/80 backdrop-blur-glass border-border/50 hover:border-primary/30 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-br from-primary/20 to-accent-purple/20 rounded-lg border border-primary/20">
                      <MessageSquare className="h-5 w-5 text-primary" />
                    </div>
                    Send Message
                  </CardTitle>
                  <CardDescription>
                    Fill out the form below and I'll get back to you within 24 hours.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {!isSubmitted ? (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Name Field */}
                      <div className="space-y-2">
                        <Label htmlFor="name" className="flex items-center gap-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          Name *
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          placeholder="Your full name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="bg-input-background border-border/50 focus:border-primary/50 transition-colors duration-300"
                        />
                      </div>

                      {/* Email Field */}
                      <div className="space-y-2">
                        <Label htmlFor="email" className="flex items-center gap-2">
                          <AtSign className="h-4 w-4 text-muted-foreground" />
                          Email *
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="your@email.com"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="bg-input-background border-border/50 focus:border-primary/50 transition-colors duration-300"
                        />
                      </div>

                      {/* Message Field */}
                      <div className="space-y-2">
                        <Label htmlFor="message" className="flex items-center gap-2">
                          <MessageSquare className="h-4 w-4 text-muted-foreground" />
                          Message *
                        </Label>
                        <Textarea
                          id="message"
                          name="message"
                          placeholder="Tell me about your project..."
                          value={formData.message}
                          onChange={handleInputChange}
                          required
                          rows={5}
                          className="bg-input-background border-border/50 focus:border-primary/50 transition-colors duration-300 resize-none"
                        />
                      </div>

                      {/* Submit Button */}
                      <Button 
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full gradient-primary text-white border-0 hover:scale-105 transition-all duration-300 group"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-4 w-4" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  ) : (
                    <motion.div 
                      className="text-center py-12"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <div className="mb-4 inline-flex p-4 bg-gradient-to-br from-primary/20 to-accent-cyan/20 rounded-full border border-primary/20">
                        <CheckCircle className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="mb-2 text-xl">Message Sent!</h3>
                      <p className="text-muted-foreground">
                        Thank you for reaching out. I'll get back to you within 24 hours.
                      </p>
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Details - Right Column */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="mb-8">
                <h2 className="mb-4 text-3xl bg-gradient-to-r from-foreground via-primary to-accent-cyan bg-clip-text text-transparent">
                  Get In Touch
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Have a question or want to work together? I'd love to hear from you. 
                  Send me a message and I'll respond as soon as possible.
                </p>
              </div>

              {/* Contact Details Grid */}
              <div className="space-y-6">
                {contactDetails.map((detail, index) => (
                  <motion.div
                    key={detail.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="bg-card/60 backdrop-blur-glass border-border/30 hover:border-primary/30 transition-all duration-300 group">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className={`p-3 bg-gradient-to-br ${detail.gradient} rounded-lg border border-border/20 group-hover:scale-110 transition-transform duration-300`}>
                            <detail.icon className={`h-5 w-5 ${detail.iconColor}`} />
                          </div>
                          <div className="flex-1">
                            <h3 className="mb-2 font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                              {detail.title}
                            </h3>
                            <div className="space-y-1">
                              {detail.details.map((line, lineIndex) => (
                                <p key={lineIndex} className="text-sm text-muted-foreground">
                                  {line}
                                </p>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Simple Map Placeholder */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <Card className="bg-card/60 backdrop-blur-glass border-border/30 overflow-hidden">
                  <CardContent className="p-0">
                    <div className="relative h-48 bg-gradient-to-br from-primary/10 via-accent-purple/10 to-accent-cyan/10 flex items-center justify-center">
                      <div className="text-center">
                        <MapPin className="h-8 w-8 text-primary mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground mb-1">Interactive Map</p>
                        <p className="text-xs text-muted-foreground/70">Tech Valley, CA</p>
                      </div>
                      
                      {/* Decorative elements to simulate map */}
                      <div className="absolute top-4 left-4 w-2 h-2 bg-accent-cyan/50 rounded-full animate-pulse" />
                      <div className="absolute bottom-6 right-6 w-3 h-3 bg-accent-pink/40 rounded-full animate-pulse-glow" />
                      <div className="absolute top-1/2 left-1/3 w-1.5 h-1.5 bg-accent-purple/60 rounded-full animate-drift" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* FAQ or Additional Info Section */}
      <Section className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent-cyan/5 to-transparent rounded-3xl" />
        
        <motion.div 
          className="relative text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="mb-6 text-3xl md:text-4xl bg-gradient-to-r from-foreground via-primary to-accent-cyan bg-clip-text text-transparent">
            Let's Start Your Project
          </h2>
          <p className="mb-8 text-lg text-muted-foreground leading-relaxed">
            Ready to transform your ideas into reality? Whether you need a complete web application, 
            mobile app, or just want to discuss your project requirements, I'm here to help.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Quick Response", description: "24-48 hour response time for all inquiries" },
              { title: "Free Consultation", description: "Initial project discussion at no cost" },
              { title: "Flexible Approach", description: "Tailored solutions for your specific needs" }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="mb-3 inline-flex p-3 bg-gradient-to-br from-primary/20 to-accent-purple/20 rounded-lg border border-primary/20">
                  <CheckCircle className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mb-2 font-medium text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Section>
    </div>
  );
}