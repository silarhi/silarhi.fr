import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

import FadeInWhenVisible from '@/components/ui/fade-in-when-visible'
import { Check } from '@/components/ui/icons'
import Section from '@/components/ui/section'
import iconProgramming from '@/icons/programming_65t2.svg'

// What a technical lead checks before trusting us with an application
const POINTS: ReactNode[] = [
    <>
        <strong>Symfony en version LTS</strong>, API Platform pour les API, PostgreSQL ou MySQL, React quand l'interface
        le justifie
    </>,
    <>
        <strong>Tests automatisés et intégration continue</strong>, Docker pour des livraisons reproductibles
    </>,
    <>
        <strong>Sécurité et RGPD</strong> : authentification, gestion fine des rôles, journalisation des actions
        sensibles
    </>,
    <>
        <strong>Le code vous appartient</strong> : dépôt Git, documentation et accès vous sont remis
    </>,
]

export default function TechnicalQuality() {
    return (
        <Section id="technique" className="bg-light dark:bg-background border-border border-t">
            <div className="grid items-center gap-12 lg:grid-cols-[6fr_5fr] lg:gap-14">
                <FadeInWhenVisible className="flex flex-col gap-5">
                    <span className="text-primary dark:text-primary-light text-sm font-bold tracking-wide uppercase">
                        Pour vos équipes techniques
                    </span>
                    <h2 className="text-foreground mb-0 text-3xl font-bold text-balance lg:text-4xl">
                        Une application qui reste maintenable dans cinq ans, par nous ou par une autre équipe
                    </h2>
                    <p className="text-foreground/80 mb-0 text-lg">
                        Nous construisons sur l'écosystème PHP le plus solide et nous publions nos propres outils en{' '}
                        <Link href="/open-source">open source</Link>.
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
                <FadeInWhenVisible delay={0.1} className="flex justify-center">
                    <Image src={iconProgramming} alt="" className="h-auto w-full max-w-md" />
                </FadeInWhenVisible>
            </div>
        </Section>
    )
}
