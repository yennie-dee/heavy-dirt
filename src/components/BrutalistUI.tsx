import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
// Brutal Card
const BrutalCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'bg-[#F0F0F0] border-4 border-black shadow-hard-black p-6 md:p-8',
      className
    )}
    {...props}
  />
));
BrutalCard.displayName = 'BrutalCard';
// Brutal Button
const brutalButtonVariants = cva(
  'inline-flex items-center justify-center uppercase font-black tracking-tighter border-4 border-black shadow-hard-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-black disabled:pointer-events-none disabled:opacity-50 transition-all duration-200 active:shadow-none active:translate-x-1 active:translate-y-1',
  {
    variants: {
      variant: {
        primary: 'bg-[#FF4500] text-black hover:bg-black hover:text-[#FF4500]',
        secondary: 'bg-[#F0F0F0] text-black hover:bg-black hover:text-[#F0F0F0]',
      },
      size: {
        default: 'h-12 px-6 text-lg',
        lg: 'h-16 px-8 text-2xl',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);
export interface BrutalButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof brutalButtonVariants> {
  asChild?: boolean;
}
const BrutalButton = React.forwardRef<HTMLButtonElement, BrutalButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(brutalButtonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
BrutalButton.displayName = 'BrutalButton';
// Brutal Input
const BrutalInput = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <Input
        className={cn(
          'h-14 text-lg font-medium border-4 border-black bg-[#F0F0F0] focus:bg-white focus:ring-0 focus:ring-offset-0 focus:border-black placeholder:text-black/50',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
BrutalInput.displayName = 'BrutalInput';
// Brutal Textarea
const BrutalTextarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => {
    return (
      <Textarea
        className={cn(
          'min-h-[150px] text-lg font-medium border-4 border-black bg-[#F0F0F0] focus:bg-white focus:ring-0 focus:ring-offset-0 focus:border-black placeholder:text-black/50',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
BrutalTextarea.displayName = 'BrutalTextarea';
// Brutal Label
const BrutalLabel = React.forwardRef<
  React.ElementRef<typeof Label>,
  React.ComponentPropsWithoutRef<typeof Label>
>(({ className, ...props }, ref) => (
  <Label
    ref={ref}
    className={cn('text-xl font-bold uppercase tracking-tighter', className)}
    {...props}
  />
));
BrutalLabel.displayName = 'BrutalLabel';
// Section Header
const SectionHeader = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <h2
    className={cn(
      'text-6xl md:text-8xl font-black uppercase tracking-tighter text-center',
      className
    )}
  >
    {children}
  </h2>
);
export {
  BrutalCard,
  BrutalButton,
  BrutalInput,
  BrutalTextarea,
  BrutalLabel,
  SectionHeader,
};