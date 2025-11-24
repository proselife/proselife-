import React, { useEffect, useRef, ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export const Section: React.FC<SectionProps> = ({ children, className = "", id }) => {
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Add a small delay for smoother sequential reveals if needed, 
          // or just trigger immediately with CSS handling the duration.
          entry.target.classList.add('is-visible');
        }
      });
    }, { 
      threshold: 0.15, // Trigger slightly later for better effect
      rootMargin: "0px 0px -50px 0px" // Don't trigger until 50px into view
    });

    const currentRef = domRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <div
      id={id}
      ref={domRef}
      className={`reveal-section ${className}`}
    >
      {children}
    </div>
  );
};