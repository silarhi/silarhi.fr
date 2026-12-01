import type { ReactNode } from 'react'

import { cn } from '@/utils/lib'

export interface CalloutProps {
    children: ReactNode
    className?: string
}

// A highlighted paragraph on a light primary background, for a key message under a section's cards
export default function Callout({ children, className }: CalloutProps) {
    return (
        <p className={cn('bg-primary/10 dark:bg-primary-light/10 mb-0 rounded-xl px-6 py-5 text-lg', className)}>
            {children}
        </p>
    )
}
