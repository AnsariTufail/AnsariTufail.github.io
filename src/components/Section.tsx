import { ReactNode } from 'react';
import { Container } from './Container';

interface SectionProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  fullWidth?: boolean;
}

export function Section({ 
  children, 
  className = '', 
  containerClassName = '',
  fullWidth = false 
}: SectionProps) {
  const content = (
    <section className={`py-12 md:py-16 lg:py-20 ${className}`}>
      {children}
    </section>
  );

  if (fullWidth) {
    return content;
  }

  return (
    <section className={`py-12 md:py-16 lg:py-20 ${className}`}>
      <Container className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}