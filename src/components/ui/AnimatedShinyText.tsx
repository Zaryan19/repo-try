import React from 'react';
import { cn } from '@/utils/cn';

interface AnimatedShinyTextProps {
  children: React.ReactNode;
  className?: string;
  shimmerWidth?: number;
}

export const AnimatedShinyText: React.FC<AnimatedShinyTextProps> = ({
  children,
  className,
}) => {
  return (
    <span
      className={cn(
        "inline-block bg-[linear-gradient(110deg,#a1a1aa,45%,#ffffff,55%,#a1a1aa)] dark:bg-[linear-gradient(110deg,#71717a,40%,#ffffff,50%,#71717a)] bg-[length:200%_100%] bg-clip-text text-transparent animate-shiny-badge font-mono",
        className
      )}
    >
      {children}
    </span>
  );
};
