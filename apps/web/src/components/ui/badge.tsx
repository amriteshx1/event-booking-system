import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-0.5 text-[11px] font-medium',
  {
    variants: {
      variant: {
        neutral: 'bg-[#EFEDE7] text-[#3F3F46]',
        mono: 'border border-[#E5E2D9] bg-[#F7F6F2] font-mono text-[#27272A]',
        success: 'bg-[#ECFDF5] text-[#15803D]',
        warning: 'bg-[#FEF3C7] text-[#B45309]',
        danger: 'bg-[#FEF2F2] text-[#DC2626]',
        accent: 'bg-[#111111] text-white',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
