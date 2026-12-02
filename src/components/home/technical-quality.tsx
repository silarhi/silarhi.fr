import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

import FadeInWhenVisible from '@/components/ui/fade-in-when-visible'
import { Check } from '@/components/ui/icons'
import Section from '@/components/ui/section'
import iconProgramming from '@/icons/programming_65t2.svg'

// What a technical lead checks before trusting us with an application (worded differently from the custom software
// page, which covers the same points)
const POINTS: ReactNode[] = [
    <>
        <strong>Symfony LTS et API Platform</strong>, PostgreSQL ou MySQL, React seulement là où l'interface en a besoin
    </>,
    <>
        <strong>Chaque modification est testée</strong> par l'intégration continue avant d'être déployée
    </>,
    <>
        <strong>Accès par rôles</strong>, actions sensibles tracées, données traitées dans le respect du RGPD
    </>,
    <>
        <strong>Tout est à votre nom</strong>&nbsp;: dépôt Git, documentation d'installation et accès
    </>,
]

export default function TechnicalQuality() {
    return (
        <Section id="technique" className="bg-surface border-border border-t">
            <div className="grid items-center gap-12 lg:grid-cols-[6fr_5fr] lg:gap-14">
                <FadeInWhenVisible className="flex flex-col gap-5">
                    <span className="text-primary dark:text-primary-light text-sm font-bold tracking-wide uppercase">
                        Pour vos équipes techniques
                    </span>
                    <h2 className="text-foreground mb-0 text-3xl font-bold text-balance lg:text-4xl">
                        Un code que d'autres développeurs PHP pourront reprendre
                    </h2>
                    <p className="text-foreground/80 mb-0 text-lg">
                        Nos applications reposent sur des briques éprouvées et sur les pratiques que nous appliquons à
                        nos propres bibliothèques <Link href="/open-source">open source</Link>.
                    </p>
                    <ul className="flex flex-col gap-3">
                        {POINTS.map((point, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <Check aria-hidden="true" className="text-success mt-1 size-5 shrink-0" />
                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>
                </FadeInWhenVisible>
                {/* Decorative: shown next to the list on large screens only */}
                <FadeInWhenVisible delay={0.1} className="hidden justify-center lg:flex">
                    <Image src={iconProgramming} alt="" className="h-auto w-full max-w-md" />
                </FadeInWhenVisible>
            </div>
        </Section>
    )
}
