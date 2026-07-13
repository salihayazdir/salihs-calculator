import type { ComponentProps } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const keyVariants = cva(
  'inline-flex min-h-11 items-center justify-center rounded-lg border text-base font-medium transition-colors outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        digit: 'border-border bg-background text-foreground hover:bg-muted',
        op: 'border-border bg-secondary text-secondary-foreground hover:bg-secondary/80',
        equals:
          'border-primary bg-primary text-primary-foreground hover:bg-primary/90',
        danger:
          'border-destructive/20 bg-destructive/10 text-destructive hover:bg-destructive/20',
      },
      span: {
        1: 'col-span-1',
        2: 'col-span-2',
      },
    },
    defaultVariants: {
      variant: 'digit',
      span: 1,
    },
  },
)

type KeyProps = ComponentProps<'button'> &
  VariantProps<typeof keyVariants> & {
    label: string
  }

export function Key({
  label,
  variant,
  span,
  className,
  type = 'button',
  ...props
}: KeyProps) {
  return (
    <button
      type={type}
      className={cn(keyVariants({ variant, span }), className)}
      {...props}
    >
      {label}
    </button>
  )
}
