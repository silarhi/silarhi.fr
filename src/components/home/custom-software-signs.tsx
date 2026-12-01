import type { IconType } from 'react-icons'

import FadeInWhenVisible from '@/components/ui/fade-in-when-visible'
import { Layers, People, Spreadsheet, Wallet } from '@/components/ui/icons'
import Section from '@/components/ui/section'
import SectionHeader from '@/components/ui/section-header'

interface Sign {
    icon: IconType
    title: string
    description: string
}

// When custom software is worth it (from the custom software service page)
const SIGNS: Sign[] = [
    {
        icon: Spreadsheet,
        title: 'Vos fichiers Excel se recopient à la main',
        description: 'Plusieurs outils, des doubles saisies, et personne ne sait quelle version est la bonne.',
    },
    {
        icon: Layers,
        title: 'Votre façon de travailler est un atout',
        description:
            "Votre circuit de validation ou vos règles de calcul ne doivent pas s'aligner sur un outil générique.",
    },
    {
        icon: People,
        title: "Vos clients ou partenaires ont besoin d'un accès",
        description: 'Un espace dédié ou une API pour partager vos données sans échanges de fichiers.',
    },
    {
        icon: Wallet,
        title: 'Vos licences coûtent plus cher chaque année',
        description: "Plus cher, à terme, qu'un outil qui vous appartient.",
    },
]

export default function CustomSoftwareSigns() {
    return (
        <Section id="sur-mesure" className="bg-light dark:bg-background">
            <SectionHeader
                eyebrow="Est-ce pour vous ?"
                title={
                    <span>
                        Le sur mesure se justifie quand <span className="text-primary">un logiciel du marché</span> ne
                        suffit plus
                    </span>
                }
            />
            <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
                {SIGNS.map((sign, index) => (
                    <FadeInWhenVisible key={sign.title} delay={(index % 2) * 0.1} className="flex">
                        <div className="bg-surface dark:bg-surface-elevated border-border flex w-full items-start gap-4 rounded-2xl border p-6">
                            <sign.icon
                                aria-hidden="true"
                                className="text-primary dark:text-primary-light mt-1 size-6 shrink-0"
                            />
                            <div>
                                <h3 className="text-foreground mb-1 text-lg font-bold">{sign.title}</h3>
                                <p className="text-foreground/70 mb-0">{sign.description}</p>
                            </div>
                        </div>
                    </FadeInWhenVisible>
                ))}
            </div>
            <FadeInWhenVisible className="mx-auto mt-6 max-w-5xl">
                <p className="bg-primary/10 dark:bg-primary-light/10 mb-0 rounded-xl px-6 py-5 text-lg">
                    À l'inverse,{' '}
                    <strong>
                        si un logiciel existant couvre 95 % de votre besoin, nous vous le dirons dès le premier échange.
                    </strong>{' '}
                    Nous ne développons pas pour développer.
                </p>
            </FadeInWhenVisible>
        </Section>
    )
}
