import { cn } from '../../lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card = ({ children, className }: CardProps) => {
  return (
    <div className={cn('rounded-lg border border-white/70 bg-white/80 shadow-sm shadow-primary-900/5 backdrop-blur dark:border-white/10 dark:bg-slate-950/70 dark:shadow-black/20 overflow-hidden', className)}>
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className }: CardProps) => (
  <div className={cn('border-b border-primary-100/70 bg-brand-gradient-soft p-6 dark:border-white/10 dark:bg-white/5', className)}>{children}</div>
);

export const CardContent = ({ children, className }: CardProps) => (
  <div className={cn('p-6', className)}>{children}</div>
);

export const CardFooter = ({ children, className }: CardProps) => (
  <div className={cn('border-t border-primary-100/70 bg-brand-gradient-soft p-6 dark:border-white/10 dark:bg-white/5', className)}>{children}</div>
);
