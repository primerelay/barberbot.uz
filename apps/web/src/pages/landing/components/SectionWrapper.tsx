import type { ReactNode } from 'react';
import { useInView } from '../../../hooks/useInView';

interface SectionWrapperProps {
  children: ReactNode;
  id?: string;
  className?: string;
}

export function SectionWrapper({ children, id, className = '' }: SectionWrapperProps) {
  const { ref, isInView } = useInView(0.1);

  return (
    <section
      ref={ref}
      id={id}
      className={`transition-all duration-700 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </section>
  );
}
