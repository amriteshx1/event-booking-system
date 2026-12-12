import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F7F4] disabled:pointer-events-none disabled:opacity-45 active:scale-[0.98]',
  {
    variants: {
      variant: {
        primary:
          'bg-[#D94826] text-white shadow-xs hover:bg-[#BF3B1C]',
        secondary:
          'bg-[#141413] text-white shadow-xs hover:bg-[#2B2A28]',
        outline:
          'border border-[#D8D3C8] bg-white text-[#141413] hover:bg-[#F2F0EB]',
        ghost:
          'text-[#615F59] hover:bg-[#EFECE5] hover:text-[#141413]',
        destructive:
          'bg-[#C5221F] text-white shadow-xs hover:bg-[#A51B18]',
        destructiveOutline:
          'border border-[#F1C5C4] bg-white text-[#C5221F] hover:bg-[#FDF2F2]',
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
