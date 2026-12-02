import AppIllustration from '@/components/home/app-illustration'
import Badge from '@/components/ui/badge'
import Button from '@/components/ui/button'
import { ArrowRight } from '@/components/ui/icons'
import Section from '@/components/ui/section'

// Named under the calls to action: the best-known clients, not the whole list
const CLIENT_NAMES = ['Airbus', 'Latécoère', 'Noous', 'Scan4All']

// No entrance animation: the h1 is the LCP element
export default function HomeHero() {
    return (
        <Section className="bg-surface border-border border-b pt-32 pb-16 lg:pt-40 lg:pb-24">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
                <div className="flex min-w-0 flex-col gap-6">
                    <div>
                        <Badge variant="secondary">Agence PHP &amp; Symfony</Badge>
                    </div>
                    {/* Keeps the words of the page title (the query the home page ranks for); the pitch comes next */}
                    <h1 className="text-foreground mb-0 text-4xl font-bold text-balance lg:text-6xl">
                        Développement d'applications web sur mesure à Toulouse
                    </h1>
                    <p className="text-foreground mb-0 text-2xl font-bold text-balance lg:text-3xl">
                        Un logiciel métier conçu pour vos processus,{' '}
                        <span className="text-primary dark:text-primary-light">pas l'inverse.</span>
                    </p>
                    <p className="text-foreground/80 mb-0 text-lg leading-relaxed lg:text-xl">
                        Outils de gestion, portails clients, back-offices et API&nbsp;: nous concevons et développons
                        des applications web sur mesure pour les PME, ETI et grands comptes. Le code vous appartient.
                    </p>
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <Button
                            as="a"
                            size="lg"
                            href="/contact"
                            data-analytics-event="cta"
                            data-analytics-location="home-hero"
                        >
                            Parler de votre projet
                            <ArrowRight aria-hidden="true" />
                        </Button>
                        <Button as="a" size="lg" href="/projets" variant="outline-primary">
                            Voir nos réalisations
                        </Button>
                    </div>
                    <p className="border-border text-foreground/70 mb-0 border-t pt-6">
                        Depuis 2018, pour{' '}
                        {CLIENT_NAMES.map((name, index) => (
                            <span key={name}>
                                <strong className="text-foreground">{name}</strong>
                                {index < CLIENT_NAMES.length - 1 && ', '}
                            </span>
                        ))}{' '}
                        et d'autres entreprises, de la PME au grand compte.
                    </p>
                </div>
                <AppIllustration />
            </div>
        </Section>
    )
}
