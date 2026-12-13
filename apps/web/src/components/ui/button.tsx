import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D1C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F6F2] disabled:pointer-events-none disabled:opacity-40 active:scale-[0.98]',
  {
    variants: {
      variant: {
        primary: 'bg-[#111111] text-white hover:bg-[#2A2927]',
        accent: 'bg-[#FF4D1C] text-white hover:bg-[#E63E10]',
        light: 'bg-white text-[#111111] hover:bg-[#F3F2EE]',
        secondary: 'bg-[#EFEDE7] text-[#111111] hover:bg-[#E4E1D9]',
        outline:
          'border border-[#D8D4CA] bg-white text-[#111111] hover:border-[#111111] hover:bg-[#F7F6F2]',
        outlineLight:
          'border border-white/25 bg-white/10 text-white backdrop-blur-sm hover:border-white/55 hover:bg-white/18',
        ghost: 'text-[#57554F] hover:bg-[#EFEDE7] hover:text-[#111111]',
        destructive: 'bg-[#DC2626] text-white hover:bg-[#B91C1C]',
        destructiveOutline:
          'border border-[#FECACA] bg-white text-[#DC2626] hover:bg-[#FEF2F2]',
      },
      size: {
        sm: 'h-8 px-3.5 text-xs',
        md: 'h-10 px-5',
        lg: 'h-11 px-6 text-sm',
        icon: 'h-9 w-9 rounded-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
