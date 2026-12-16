import clsx from 'clsx'
import type { LabelHTMLAttributes, ReactNode } from 'react'

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
    children: ReactNode
}

export default function Label({ htmlFor, children, className, ...props }: LabelProps) {
    return (
        <label
            htmlFor={htmlFor}
            className={clsx('mb-2 block text-sm font-semibold tracking-wide', className)}
            {...props}
        >
            {children}
        </label>
    )
}
