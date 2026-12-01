import FadeInWhenVisible from '@/components/ui/fade-in-when-visible'
import { ChevronDown } from '@/components/ui/icons'
import Section from '@/components/ui/section'

interface Question {
    question: string
    answer: string
}

// Short versions of the custom software page's FAQ (that page carries the full answers and the FAQPage JSON-LD)
const QUESTIONS: Question[] = [
    {
        question: 'Combien coûte un logiciel sur mesure ?',
        answer: "Il n'y a pas de tarif unique. Nous chiffrons au forfait après une phase d'analyse, sur un périmètre écrit et validé ensemble. Le devis est gratuit et sans engagement.",
    },
    {
        question: 'Combien de temps faut-il ?',
        answer: 'Quelques semaines pour un premier périmètre utilisable, plusieurs mois pour une plateforme complète, livrée par lots.',
    },
    {
        question: 'À qui appartient le code ?',
        answer: "À vous. Vous pouvez faire évoluer l'application avec nous ou avec une autre équipe.",
    },
    {
        question: 'Intervenez-vous en dehors de Toulouse ?',
        answer: 'Oui, partout en France, à distance, avec des points réguliers en visioconférence et des déplacements quand le projet le demande.',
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
                </FadeInWhenVisible>
            </div>
        </Section>
    )
}
