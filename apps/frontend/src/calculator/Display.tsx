import { cn } from '@/lib/utils'

type DisplayProps = {
  expression: string
  value: string
  error: string | null
}

export function Display({ expression, value, error }: DisplayProps) {
  return (
    <div className="flex flex-col gap-2 rounded-lg border bg-muted/40 px-4 py-3">
      <p
        className={cn(
          'min-h-5 truncate text-right text-sm text-muted-foreground',
          !expression && 'invisible',
        )}
        aria-live="polite"
      >
        {expression || ' '}
      </p>
      <p className="truncate text-right text-3xl font-medium tracking-tight">
        {value}
      </p>
      {error ? (
        <p className="truncate text-right text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
