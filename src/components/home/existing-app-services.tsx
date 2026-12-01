import Link from 'next/link'

import FadeInWhenVisible from '@/components/ui/fade-in-when-visible'
import { ArrowRight } from '@/components/ui/icons'
import Section from '@/components/ui/section'
import SectionHeader from '@/components/ui/section-header'
import type { Service } from '@/utils/service'

interface PainPoint {
    serviceSlug: string
    situation: string
    title: string
    pain: string
    action: string
}

// The services for an application that already exists, introduced by the problem they solve
const PAIN_POINTS: PainPoint[] = [
    {
        serviceSlug: 'reprise-application-web-existante',
        situation: 'Votre prestataire ne répond plus',
        title: "Reprise d'application",
        pain: "Code sans documentation, versions obsolètes, personne pour expliquer pourquoi tel écran fonctionne ainsi : chaque correction devient un risque et plus personne n'ose toucher à l'application. Nous l'auditons, la remettons à niveau et reprenons les évolutions, sans tout réécrire.",
        action: 'Reprendre mon application',
    },
    {
        serviceSlug: 'tierce-maintenance-applicative',
        situation: "Votre application tourne, mais personne ne s'en occupe",
        title: 'Maintenance applicative (TMA)',
        pain: "Les bugs traînent, la montée de version PHP est repoussée d'année en année et les failles de sécurité s'accumulent. Une application en production a besoin de quelqu'un qui la connaît : nous prenons en charge corrections, sécurité, montées de version et évolutions, dans la durée.",
        action: 'Confier la maintenance',
    },
    {
        serviceSlug: 'modernisation-interface-symfony',
        situation: 'Vos utilisateurs subissent une interface datée',
        title: "Modernisation de l'interface",
        pain: "Pages qui se rechargent à chaque clic, jQuery partout, un front JavaScript qui double chaque développement : l'outil ralentit vos équipes au lieu de les aider. Nous modernisons l'interface avec Symfony UX et Turbo, écran par écran, sans arrêter l'application.",
        action: 'Moderniser mon interface',
    },
    {
        serviceSlug: 'integration-flux-bancaires',
        situation: 'Votre trésorerie passe par des copier-coller',
        title: 'Intégration de flux bancaires',
        pain: 'Relevés téléchargés à la main, virements ressaisis, rapprochements dans un tableur : des heures perdues chaque semaine et des erreurs difficiles à retrouver. Nous connectons votre application à vos banques (EBICS, CFONB, SEPA) pour importer, envoyer et lettrer automatiquement.',
        action: 'Automatiser mes flux',
    },
]

export default function ExistingAppServices({ services }: { services: Service[] }) {
    // Only the published service pages, so a draft never gets a link
    const publishedSlugs = new Set(services.map((service) => service.slug))
    const items = PAIN_POINTS.filter((item) => publishedSlugs.has(item.serviceSlug))

    return (
        <Section id="services" className="bg-light dark:bg-background border-border border-t">
            <SectionHeader
                eyebrow="Nos autres services"
                title={
                    <span>
                        Votre application <span className="text-primary">existe déjà</span> ?
                    </span>
                }
            />
            <div className="grid gap-6 md:grid-cols-2">
                {items.map((item, index) => (
                    <FadeInWhenVisible key={item.serviceSlug} delay={(index % 2) * 0.1} className="flex">
                        <Link
                            href={`/${item.serviceSlug}`}
                            className="bg-surface dark:bg-surface-elevated border-border hover:border-primary/40 group flex w-full flex-col gap-2 rounded-2xl border p-7 text-inherit shadow-sm transition-[border-color,box-shadow] hover:no-underline hover:shadow-md"
                        >
                            <span className="text-foreground/60 text-sm font-bold">{item.situation}</span>
                            <span className="text-foreground text-xl font-bold">{item.title}</span>
                            <span className="text-foreground/70">{item.pain}</span>
                            <span className="text-primary dark:text-primary-light mt-auto inline-flex items-center gap-2 pt-2 font-medium">
                                {item.action}
                                <ArrowRight
                                    aria-hidden="true"
                                    className="size-4 transition-transform group-hover:translate-x-1"
                                />
                            </span>
                        </Link>
                    </FadeInWhenVisible>
                ))}
            </div>
        </Section>
    )
}
