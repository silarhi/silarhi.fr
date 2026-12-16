import clsx from 'clsx'
import type { ReactNode } from 'react'

interface BadgeProps {
    children: ReactNode
    variant?: 'primary' | 'secondary' | 'outline-primary' | 'solid' | 'overlay'
    size?: 'sm' | 'md'
    icon?: ReactNode
    className?: string
}

const variantStyles = {
    primary: 'bg-primary/10 text-primary dark:bg-primary-light/20 dark:text-primary-light',
    secondary: 'bg-secondary/10 text-secondary-dark dark:bg-secondary-light/20 dark:text-secondary-light',
    'outline-primary':
        'hover:border-primary hover:bg-primary/5 hover:text-primary text-gray-700 bg-surface border border-gray-300 transition-colors dark:bg-light dark:border-border dark:text-foreground dark:hover:border-primary-light dark:hover:bg-primary-light/10',
    // The selected filter of the projects page
    solid: 'bg-primary text-surface dark:bg-primary-light/20 dark:text-primary-light',
    // On top of a project screenshot
    overlay: 'text-foreground bg-surface/95 dark:bg-light/95 shadow-lg backdrop-blur-sm',
}

const sizeStyles = {
    sm: 'px-3 py-1 text-xs',
    md: 'px-4 py-1.5 text-sm',
}

export default function Badge({ children, variant = 'primary', size = 'md', icon, className }: BadgeProps) {
    return (
        // clsx, not cn(): the badge reaches the browser bundle, which leaves tailwind-merge out. A className must not
        // repeat a property the variant or size sets (colours, padding): add a variant instead
        <span
            className={clsx(
                'inline-flex items-center gap-2 rounded-full font-medium',
                variantStyles[variant],
                sizeStyles[size],
                className
            )}
        >
            {icon}
            {children}
        </span>
    )
}
