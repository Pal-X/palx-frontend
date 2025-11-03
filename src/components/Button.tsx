import { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'text';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
  fullWidth?: boolean;
  asChild?: boolean;
}

export function Button({
  variant = 'primary',
  children,
  fullWidth = false,
  asChild = false,
  className,
  ...props
}: ButtonProps) {
  const Component = asChild ? 'a' : 'button';
  
  return (
    <Component
      className={cn(
        'inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors',
        fullWidth ? 'w-full' : '',
        variant === 'primary' && 'bg-{brand_color} text-black hover:bg-{brand_color}/90 focus:ring-{brand_color}',
        variant === 'secondary' && 'border border-{brand_color} text-{brand_color} hover:bg-{brand_color}/5 focus:ring-{brand_color}',
        variant === 'text' && 'text-{brand_color} hover:bg-{brand_color}/5 focus:ring-{brand_color}',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export function CTAButton({ type = 'online', fullWidth = false, asChild = false }: { 
  type: 'online' | 'studio', 
  fullWidth?: boolean,
  asChild?: boolean
}) {
  return (
    <Button 
      asChild={asChild}
      variant={type === 'online' ? 'primary' : 'secondary'} 
      fullWidth={fullWidth}
    >
      {type === 'online' ? '立即体验 / Start free' : '预约到店 / Book a session'}
    </Button>
  );
}