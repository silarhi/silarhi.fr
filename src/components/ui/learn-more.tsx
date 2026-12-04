import Link from 'next/link'
import type { ReactNode } from 'react'

import { cn } from '@/utils/lib'

export interface LearnMoreProps {
    href: string
    children: ReactNode
    className?: string
}

// A low-key "pour en savoir plus" text link: points to a detail page without pulling the reader away like a button
export default function LearnMore({ href, children, className }: LearnMoreProps) {
    return (
        <p className={cn('text-foreground/70 mb-0', className)}>
            Pour en savoir plus&nbsp;:{' '}
            <Link href={href} className="tap-target underline underline-offset-4">
                {children}
            </Link>
        </p>
    )
}
