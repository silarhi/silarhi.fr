import Link from 'next/link'

import FadeInWhenVisible from '@/components/ui/fade-in-when-visible'
import { ArrowRight, ChevronDown } from '@/components/ui/icons'
import LearnMore from '@/components/ui/learn-more'
import Section from '@/components/ui/section'

interface Question {
    question: string
    answer: string
}

// Written for the home page: the custom software page has its own FAQ (with the FAQPage JSON-LD), so these
// questions and answers must not repeat it word for word
const QUESTIONS: Question[] = [
    {
        question: 'Quel budget prévoir\u00a0?',
        answer: 'Il dépend du nombre d’écrans, de vos règles métier et des outils à connecter. Après un premier échange, nous vous remettons un devis gratuit, au forfait.',
    },
    {
        question: 'Quand pourrai-je utiliser l’application\u00a0?',
        answer: 'Dès le premier lot\u00a0: les premières fonctionnalités sont en ligne en quelques semaines, le reste arrive par étapes.',
    },
    {
        question: 'Puis-je changer de prestataire plus tard\u00a0?',
        answer: 'Oui. Le code, le dépôt Git et les accès sont à votre nom\u00a0: une autre équipe peut reprendre l’application sans repartir de zéro.',
    },
    {
        question: 'Travaillez-vous seulement avec des entreprises toulousaines\u00a0?',
        answer: 'Non. Nous sommes basés à Toulouse mais nos clients sont partout en France\u00a0: nous travaillons à distance et nous nous déplaçons quand le projet le demande.',
    },
]

export default function HomeFaq() {
    return (
        <Section id="questions" className="bg-light dark:bg-background border-border border-t">
            <div className="grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-14">
                <FadeInWhenVisible className="flex flex-col gap-4">
                    <span className="text-primary dark:text-primary-light text-sm font-bold tracking-wide uppercase">
                        Questions fréquentes
                    </span>
                    <h2 className="text-foreground mb-0 text-3xl font-bold text-balance lg:text-4xl">
                        Ce qu'on nous demande avant de commencer
                    </h2>
                </FadeInWhenVisible>
                <FadeInWhenVisible delay={0.1}>
                    <div className="border-border border-t">
                        {QUESTIONS.map((item, index) => (
                            <details
                                key={item.question}
                                open={index === 0}
                                className="border-border group border-b py-5"
                            >
                                <summary className="text-foreground flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
                                    {item.question}
                                    <ChevronDown
                                        aria-hidden="true"
                                        className="size-5 shrink-0 transition-transform group-open:rotate-180"
                                    />
                                </summary>
                                <p className="text-foreground/70 mt-3 mb-0">{item.answer}</p>
                            </details>
                        ))}
                    </div>
                    {/* The last section before the contact banner: invite the question rather than send readers away */}
                    <p className="text-foreground mt-6 mb-0 text-lg font-bold">
                        Votre question n'y est pas&nbsp;?{' '}
                        <Link
                            href="/contact"
                            className="text-primary dark:text-primary-light inline-flex items-center gap-1"
                            data-analytics-event="cta"
                            data-analytics-location="home-faq"
                        >
                            Posez-la-nous
                            <ArrowRight aria-hidden="true" className="size-4" />
                        </Link>
                    </p>
                    <LearnMore href="/developpement-logiciel-sur-mesure" className="mt-3">
                        budget, délais et choix entre logiciel du marché et sur mesure
                    </LearnMore>
                </FadeInWhenVisible>
            </div>
        </Section>
    )
}
