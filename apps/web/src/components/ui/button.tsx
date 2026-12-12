import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F6F8] disabled:pointer-events-none disabled:opacity-45 active:scale-[0.98]',
  {
    variants: {
      variant: {
        primary:
          'bg-[#0F766E] text-white shadow-xs hover:bg-[#115E59]',
        secondary:
          'bg-[#0C1821] text-white shadow-xs hover:bg-[#1B2F3E]',
        outline:
          'border border-[#CBD5DF] bg-white text-[#0C1821] hover:bg-[#EBF0F4]',
        ghost:
          'text-[#4B5C6B] hover:bg-[#E6ECEF] hover:text-[#0C1821]',
        destructive:
          'bg-[#BE123C] text-white shadow-xs hover:bg-[#9F1239]',
        destructiveOutline:
          'border border-[#F5C2CE] bg-white text-[#BE123C] hover:bg-[#FFF1F4]',
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-10 px-4',
        lg: 'h-11 px-5 text-sm',
        icon: 'h-9 w-9',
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
