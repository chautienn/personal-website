import { Mail } from 'lucide-react'
import { EMAIL, EMAIL_MAILTO } from '@/lib/data'
import { cn } from '@/lib/utils'

export function EmailButton({ className }: { className?: string }) {
  return (
    <a
      href={EMAIL_MAILTO}
      className={cn(
        'inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none',
        className,
      )}
      aria-label={`Email ${EMAIL}`}
    >
      <Mail className="size-4" aria-hidden="true" />
      {EMAIL}
    </a>
  )
}
