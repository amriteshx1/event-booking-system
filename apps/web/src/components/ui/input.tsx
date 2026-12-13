import * as React from 'react';
import { cn } from '@/lib/utils';

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => {
  return (
    <input
      ref={ref}
      type={type}
      className={cn(
        'flex h-10 w-full rounded-lg border border-[#DCDCD5] bg-white px-3.5 py-2 text-sm text-[#09090B] placeholder:text-[#A1A1AA] transition-colors focus-visible:border-[#09090B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B]/10 disabled:cursor-not-allowed disabled:bg-[#F2F1EC] disabled:opacity-60',
        className
      )}
      {...props}
    />
  );
});
Input.displayName = 'Input';
