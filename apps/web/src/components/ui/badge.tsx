import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold tracking-wide',
  {
    variants: {
      variant: {
        neutral: 'bg-[#F2F0EB] text-[#4E4C47]',
        mono: 'bg-[#F2F0EB] font-mono text-[#3D3B37] border border-[#E5E1D8]',
        success: 'bg-[#E9F6F0] text-[#147A53]',
        warning: 'bg-[#FEF3E2] text-[#B45309]',
        danger: 'bg-[#FDECEC] text-[#C5221F]',
        accent: 'bg-[#FDEEE9] text-[#BF3B1C]',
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
