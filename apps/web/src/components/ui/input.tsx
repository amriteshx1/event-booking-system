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
        'flex h-10 w-full rounded-[3px] border border-[#CFCABD] bg-transparent px-3 py-2 text-sm text-[#111111] placeholder:text-[#A29E92] transition-colors focus-visible:border-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/10 disabled:cursor-not-allowed disabled:opacity-60',
        className
      )}
      {...props}
    />
  );
});
Input.displayName = 'Input';
