import Image from 'next/image'
import Link from 'next/link'

import Callout from '@/components/ui/callout'
import FadeInWhenVisible from '@/components/ui/fade-in-when-visible'
import Section from '@/components/ui/section'
import SectionHeader from '@/components/ui/section-header'
import iconDevelopment from '@/icons/dev-productivity_5wps.svg'
import iconIdeas from '@/icons/ideas_vn7a.svg'
import iconDeployment from '@/icons/maintenance_4unj.svg'
import iconMeeting from '@/icons/meeting_dunc.svg'

interface Step {
    icon: string
    title: string
    description: string
}

const STEPS: Step[] = [
    {
        icon: iconMeeting,
        title: 'Analyse',
        description:
            "Nous étudions votre besoin pour éliminer toute zone d'ombre. Vous obtenez un périmètre écrit et un forfait ferme avant de commencer.",
    },
    {
        icon: iconIdeas,
        title: 'Conception',
        description: 'Une solution sur mesure, pensée pour durer et évoluer facilement.',
    },
    {
        icon: iconDevelopment,
        title: 'Développement',
        description:
            'Livré par lots\u00a0: vous utilisez les premières fonctionnalités pendant que les suivantes se construisent.',
    },
    {
        icon: iconDeployment,
        title: 'Déploiement',
        description: 'Une mise en production automatisée, sans interruption de votre activité.',
    },
]

export default function Methodology() {
    return (
        <Section id="methodologie" className="bg-light dark:bg-background border-border border-t">
            <SectionHeader
                eyebrow="Notre méthode"
                title={
                    <span>
                        De l'idée à la mise en production, <span className="text-primary">par étapes</span>
                    </span>
                }
                description="Tout commence par un premier échange et un devis gratuit. Vous validez ensuite chaque étape avant de passer à la suivante."
            />
            <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {STEPS.map((step, index) => (
                    <li key={step.title} className="flex">
                        <FadeInWhenVisible
                            delay={index * 0.1}
                            className="bg-surface dark:bg-surface-elevated border-border flex w-full flex-col gap-4 rounded-2xl border p-6 shadow-sm"
                        >
                            {/* Hidden on phones, where the four stacked cards would take more than two screens */}
                            <div className="hidden h-32 items-center justify-center sm:flex">
                                <Image src={step.icon} alt="" height={128} className="h-32 w-auto" />
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="bg-primary/10 text-primary flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-bold">
                                    {index + 1}
                                </span>
                                <h3 className="text-foreground mb-0 text-xl font-bold">{step.title}</h3>
                            </div>
                            <p className="text-foreground/70 mb-0">{step.description}</p>
                        </FadeInWhenVisible>
                    </li>
                ))}
            </ol>
            <FadeInWhenVisible className="mt-6">
                <Callout>
                    <strong>Et après&nbsp;?</strong> Un contrat de{' '}
                    <Link href="/tierce-maintenance-applicative">maintenance applicative</Link> couvre les corrections,
                    la sécurité, les montées de version et les évolutions. La plupart de nos clients nous confient leur
                    application sur plusieurs années.
                </Callout>
            </FadeInWhenVisible>
        </Section>
    )
}
