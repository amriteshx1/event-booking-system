import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * Badges are plain typographic labels: no filled pill, no tinted background.
 * Status is carried by type weight and (sparingly) text colour only.
 */
const badgeVariants = cva(
  'inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-medium',
  {
    variants: {
      variant: {
        neutral: 'text-[#6B675D]',
        mono: 'font-mono tracking-tight text-[#3A3830]',
        success: 'text-[#15803D]',
        warning: 'text-[#B45309]',
        danger: 'text-[#B91C1C]',
        accent: 'border-b border-[#111111] font-mono uppercase tracking-[0.08em] text-[#111111]',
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
