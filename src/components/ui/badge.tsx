import { cn } from '@/lib/utils'

interface BadgeProps {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger'
  children: React.ReactNode
  className?: string
}

export function Badge({ variant = 'default', children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium',
        {
          'bg-border text-text-secondary': variant === 'default',
          'bg-primary/20 text-primary': variant === 'primary',
          'bg-success/20 text-success': variant === 'success',
          'bg-warning/20 text-warning': variant === 'warning',
          'bg-danger/20 text-danger': variant === 'danger',
        },
        className
      )}
    >
      {children}
    </span>
  )
}