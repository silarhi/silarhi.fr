import Image from 'next/image'

import Callout from '@/components/ui/callout'
import FadeInWhenVisible from '@/components/ui/fade-in-when-visible'
import LearnMore from '@/components/ui/learn-more'
import Section from '@/components/ui/section'
import SectionHeader from '@/components/ui/section-header'
import iconProcess from '@/icons/process_0wew.svg'
import iconSavings from '@/icons/savings_d97f.svg'
import iconSpreadsheets from '@/icons/spreadsheets_bh6n.svg'
import iconTeamPermissions from '@/icons/team-permissions_1lrk.svg'

interface Sign {
    illustration: string
    title: string
    description: string
}

// When custom software is worth it (from the custom software service page)
const SIGNS: Sign[] = [
    {
        illustration: iconSpreadsheets,
        title: 'Vos fichiers Excel se recopient à la main',
        description: 'Plusieurs outils, des doubles saisies, et personne ne sait quelle version est la bonne.',
    },
    {
        illustration: iconProcess,
        title: 'Votre façon de travailler est un atout',
        description:
            "Votre circuit de validation ou vos règles de calcul ne doivent pas s'aligner sur un outil générique.",
    },
    {
        illustration: iconTeamPermissions,
        title: "Vos clients ou partenaires ont besoin d'un accès",
        description: 'Un espace dédié ou une API pour partager vos données sans échanges de fichiers.',
    },
    {
        illustration: iconSavings,
        title: 'Vos licences coûtent plus cher chaque année',
        description: "Plus cher, à terme, qu'un outil qui vous appartient.",
    },
]

export default function CustomSoftwareSigns() {
    return (
        <Section id="sur-mesure" className="bg-light dark:bg-background">
            <SectionHeader
                eyebrow="Est-ce pour vous&nbsp;?"
                title={
                    <span>
                        Le sur mesure se justifie quand <span className="text-primary">un logiciel du marché</span> ne
                        suffit plus
                    </span>
                }
            />
            <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
                {SIGNS.map((sign, index) => (
                    // Illustrations from sm up only: on phones they doubled the height of each card
                    <FadeInWhenVisible key={sign.title} delay={(index % 2) * 0.1} className="flex">
                        <div className="bg-surface dark:bg-surface-elevated border-border flex w-full flex-col gap-5 rounded-2xl border p-6 sm:flex-row sm:items-center">
                            <div className="hidden h-28 shrink-0 items-center justify-center sm:flex sm:w-32">
                                <Image src={sign.illustration} alt="" height={112} className="h-28 w-auto" />
                            </div>
                            <div>
                                <h3 className="text-foreground mb-1 text-lg font-bold">{sign.title}</h3>
                                <p className="text-foreground/70 mb-0">{sign.description}</p>
                            </div>
                        </div>
                    </FadeInWhenVisible>
                ))}
            </div>
            <FadeInWhenVisible className="mx-auto mt-6 max-w-5xl">
                <Callout>
                    À l'inverse,{' '}
                    <strong>
                        quand un logiciel du marché répond déjà à l'essentiel de votre besoin, nous vous le disons dès
                        le premier échange
                    </strong>{' '}
                    plutôt que de vous vendre un développement.
                </Callout>
                <LearnMore href="/developpement-logiciel-sur-mesure" className="mt-4 text-center">
                    notre approche du développement de logiciel métier sur mesure
                </LearnMore>
            </FadeInWhenVisible>
        </Section>
    )
}
