import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-0.5 text-[11px] font-semibold tracking-wide',
  {
    variants: {
      variant: {
        neutral: 'bg-[#EBF0F4] text-[#3B4C5B]',
        mono: 'bg-[#EBF0F4] font-mono text-[#2A3B49] border border-[#DCE2E8]',
        success: 'bg-[#E8F7EE] text-[#15803D]',
        warning: 'bg-[#FEF3C7] text-[#B45309]',
        danger: 'bg-[#FFE4E8] text-[#BE123C]',
        accent: 'bg-[#E6F4F1] text-[#0F766E]',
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
