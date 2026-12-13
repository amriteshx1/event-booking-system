import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6] disabled:pointer-events-none disabled:opacity-40 active:scale-[0.98]',
  {
    variants: {
      variant: {
        primary: 'bg-[#09090B] text-white hover:bg-[#27272A]',
        light: 'bg-white text-[#09090B] hover:bg-[#F4F4F5]',
        secondary: 'bg-[#F2F1EC] text-[#09090B] hover:bg-[#E7E5DF]',
        outline:
          'border border-[#D6D5CE] bg-white text-[#09090B] hover:border-[#09090B] hover:bg-[#FAF9F6]',
        outlineLight:
          'border border-white/25 bg-white/8 text-white backdrop-blur-sm hover:border-white/50 hover:bg-white/15',
        ghost: 'text-[#52525B] hover:bg-[#F2F1EC] hover:text-[#09090B]',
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
