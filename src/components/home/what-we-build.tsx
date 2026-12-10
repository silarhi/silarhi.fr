import Image from 'next/image'
import Link from 'next/link'

import Button from '@/components/ui/button'
import FadeInWhenVisible from '@/components/ui/fade-in-when-visible'
import { ArrowRight } from '@/components/ui/icons'
import Section from '@/components/ui/section'
import SectionHeader from '@/components/ui/section-header'
import { getProjectBySlug } from '@/utils/project'

interface Kind {
    projectSlug: string
    title: string
    description: string
}

// Kinds of applications, each illustrated by a case study (with its screenshot)
const FEATURED_KINDS: Kind[] = [
    {
        projectSlug: 'iris',
        title: 'Applications de gestion',
        description: 'Commandes, distributeurs, livraisons ou dossiers, avec rôles, workflows et exports.',
    },
    {
        projectSlug: 'paynoous',
        title: 'Facturation et paiements',
        description: 'Demandes de facturation, paiements, relances des impayés et exports comptables.',
    },
    {
        projectSlug: 'onboarding',
        title: 'Outils RH et internes',
        description: 'Recrutement, intégration des collaborateurs, formulaires et exports planifiés.',
    },
]

// More kinds, as text cards
const OTHER_KINDS: Kind[] = [
    {
        projectSlug: 'master-vendor-portal',
        title: 'Portails et extranets',
        description: 'Un espace pour vos clients, fournisseurs ou agences, comme le Master Vendor Portal.',
    },
    {
        projectSlug: 'applications-plm-aeronautique',
        title: 'Applications critiques',
        description:
            "L'écosystème d'applications de cycle de vie produits de Latécoère, aux normes du secteur aéronautique.",
    },
    {
        projectSlug: 'api-tracking',
        title: 'API et intégrations',
        description:
            'Une API de licences documentée pour Scan4All, des connecteurs vers votre CRM, votre ERP ou votre banque.',
    },
    {
        projectSlug: 'docland',
        title: 'Back-offices',
        description: 'La plateforme de gestion documentaire utilisée en interne chez Airbus.',
    },
]

// Drops a kind whose case study is unpublished, so the home page never links to a 404
async function withProjects(kinds: Kind[]) {
    const projects = await Promise.all(kinds.map((kind) => getProjectBySlug(kind.projectSlug)))
    return kinds.flatMap((kind, index) => {
        const project = projects[index]
        return project ? [{ ...kind, project }] : []
    })
}

export default async function WhatWeBuild({ projectCount }: { projectCount: number }) {
    const [featured, others] = await Promise.all([withProjects(FEATURED_KINDS), withProjects(OTHER_KINDS)])

    return (
        <Section id="realisations" className="bg-surface border-border border-t">
            <SectionHeader
                eyebrow="Ce que nous développons"
                title={
                    <span>
                        Des solutions pensées pour <span className="text-primary">votre réussite</span>
                    </span>
                }
                description="Accessibles depuis n'importe quel navigateur, avec une seule version à maintenir."
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {featured.map(({ project, ...kind }, index) => (
                    <FadeInWhenVisible key={kind.projectSlug} delay={index * 0.1} className="flex">
                        <Link
                            href={`/projets/${project.slug}`}
                            data-analytics-event="project-view"
                            data-analytics-slug={project.slug}
                            className="bg-surface dark:bg-surface-elevated border-border hover:border-primary/40 group flex w-full flex-col overflow-hidden rounded-2xl border text-inherit shadow-sm transition-[border-color,box-shadow] hover:no-underline hover:shadow-md"
                        >
                            {project.image && (
                                <span className="bg-primary/10 dark:bg-primary-light/10 block px-6 pt-5">
                                    <span className="relative block aspect-16/10 overflow-hidden rounded-t-md border-6 border-b-0 border-gray-800">
                                        <Image
                                            src={project.image}
                                            alt=""
                                            fill
                                            sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 90vw"
                                            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                                            placeholder={project.imageMetadata?.blur ? 'blur' : 'empty'}
                                            blurDataURL={project.imageMetadata?.blur}
                                        />
                                    </span>
                                </span>
                            )}
                            <span className="flex flex-1 flex-col gap-2 p-6">
                                <span className="text-foreground text-xl font-bold">{kind.title}</span>
                                <span className="text-foreground/70">{kind.description}</span>
                                {/* Inline arrow kept with the client name, so it follows the text when the line wraps */}
                                <span className="text-primary dark:text-primary-light mt-auto pt-2 font-medium">
                                    Exemple&nbsp;: {project.name ?? project.title}, pour{' '}
                                    <span className="whitespace-nowrap">
                                        {project.client.name}
                                        <ArrowRight
                                            aria-hidden="true"
                                            className="ml-2 inline size-4 align-[-0.125em] transition-transform group-hover:translate-x-1"
                                        />
                                    </span>
                                </span>
                            </span>
                        </Link>
                    </FadeInWhenVisible>
                ))}
            </div>
            <div className="mt-4 grid gap-4 md:mt-6 md:grid-cols-2 md:gap-6">
                {others.map(({ project, ...kind }, index) => (
                    <FadeInWhenVisible key={kind.projectSlug} delay={(index % 2) * 0.1} className="flex">
                        <Link
                            href={`/projets/${project.slug}`}
                            data-analytics-event="project-view"
                            data-analytics-slug={project.slug}
                            className="bg-surface dark:bg-surface-elevated border-border hover:border-primary/40 group flex w-full flex-col gap-2 rounded-2xl border p-5 text-inherit md:p-6 shadow-sm transition-[border-color,box-shadow] hover:no-underline hover:shadow-md"
                        >
                            {/* On phones the arrow sits by the title instead of a "Voir le projet" line */}
                            <span className="text-foreground flex items-center justify-between gap-3 text-lg font-bold">
                                {kind.title}
                                <ArrowRight
                                    aria-hidden="true"
                                    className="text-primary dark:text-primary-light size-4 shrink-0 md:hidden"
                                />
                            </span>
                            <span className="text-foreground/70">{kind.description}</span>
                            <span className="text-primary dark:text-primary-light mt-auto hidden items-center gap-2 pt-2 font-medium md:inline-flex">
                                Voir le projet
                                <ArrowRight
                                    aria-hidden="true"
                                    className="size-4 transition-transform group-hover:translate-x-1"
                                />
                            </span>
                        </Link>
                    </FadeInWhenVisible>
                ))}
            </div>
            <div className="mt-10 text-center">
                <Button as="a" href="/projets" variant="outline-primary" size="lg">
                    Voir nos {projectCount} projets
                </Button>
            </div>
        </Section>
    )
}
