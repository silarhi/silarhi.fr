import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import JsonLd from '@/components/json-ld'
import Markdown from '@/components/markdown'
import ProjectCard from '@/components/project-card'
import ProjectsCTA from '@/components/projects-cta'
import Badge from '@/components/ui/badge'
import BadgeGroup from '@/components/ui/badge-group'
import Button from '@/components/ui/button'
import CardGrid from '@/components/ui/card-grid'
import { ArrowLeft, ArrowRight, Calendar, FileText } from '@/components/ui/icons'
import { LaptopMockup } from '@/components/ui/mockup'
import ProjectScopeBadge from '@/components/ui/project-scope-badge'
import Section from '@/components/ui/section'
import SectionHeader from '@/components/ui/section-header'
import SectionTitle from '@/components/ui/section-title'
import { generateProjectPageSchema, generateProjectSchema } from '@/lib/schemas/project'
import { cn } from '@/utils/lib'
import {
    formatProjectDuration,
    formatProjectPeriod,
    getAllProjectSlugs,
    getEngagementTypeLabel,
    getProjectBySlug,
    getProjectsByClient,
    getRelatedProjects,
} from '@/utils/project'
import { getCanonicalUrl } from '@/utils/url'

interface ProjectPageProps {
    params: Promise<{
        slug: string
    }>
}

// Unknown slugs get the static 404 page instead of a server render
export const dynamicParams = false

export async function generateStaticParams() {
    const slugs = await getAllProjectSlugs()
    return slugs.map((slug) => ({
        slug,
    }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
    const { slug } = await params
    const project = await getProjectBySlug(slug)

    if (!project) {
        return {}
    }

    return {
        title: `${project.title} - SILARHI`,
        description: project.excerpt,
        alternates: {
            canonical: getCanonicalUrl(`/projets/${slug}`),
        },
    }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
    const { slug } = await params
    const project = await getProjectBySlug(slug)

    if (!project) {
        notFound()
    }

    // Get projects by this client to check if we should show a link (efficient lookup)
    const clientProjects = await getProjectsByClient(project.client.slug)
    const hasMultipleProjects = clientProjects.length > 1
    const relatedProjects = await getRelatedProjects(project)

    // Generate project page schemas
    const projectSchemas = [generateProjectPageSchema(project), generateProjectSchema(project)]

    return (
        <>
            <JsonLd data={projectSchemas} />
            {/* Hero Section */}
            <Section className="bg-surface pt-32 pb-16 lg:pt-40 lg:pb-24">
                <Link
                    href="/projets"
                    className="tap-target group text-foreground/80 hover:text-primary mb-8 inline-flex min-h-6 items-center gap-2 text-sm transition-colors"
                >
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                    Retour aux projets
                </Link>

                <BadgeGroup gap="lg" className="mb-6">
                    <Badge>{project.category}</Badge>
                    <Badge>{project.client.sector}</Badge>
                    <ProjectScopeBadge scope={project.scope} />
                </BadgeGroup>
                <div
                    className={cn({
                        'grid items-center gap-12 lg:grid-cols-2': project.image,
                        'max-w-4xl': !project.image,
                    })}
                >
                    <div>
                        <SectionTitle level={1} className="mb-6 text-balance">
                            {project.name && project.name + ' - '}
                            {project.title}
                        </SectionTitle>
                        <p className="text-foreground/80 mb-8 text-xl uppercase">
                            <Markdown source={project.client.name} variant="inline" />
                        </p>
                        <div className="flex gap-8 text-sm">
                            <div>
                                <div className="text-foreground/80 mb-1 uppercase">
                                    {project.endDate ? 'Période' : 'Année'}
                                </div>
                                <div className="text-foreground font-semibold">
                                    {formatProjectPeriod(project, 'year')}
                                </div>
                            </div>
                            {project.endDate && (
                                <div>
                                    <div className="text-foreground/80 mb-1 uppercase">Durée</div>
                                    <div className="text-foreground font-semibold">
                                        {formatProjectDuration(project.date, project.endDate)}
                                    </div>
                                </div>
                            )}
                        </div>
                        {project.url && (
                            <div className="mt-6">
                                <Link
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="tap-target text-primary hover:text-primary-dark group inline-flex items-center gap-2 font-medium transition-colors"
                                >
                                    Voir le projet en ligne
                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </Link>
                            </div>
                        )}
                    </div>

                    {project.image && (
                        <div>
                            <LaptopMockup
                                src={project.image}
                                alt={project.title}
                                blurDataURL={project.imageMetadata?.blur}
                            />
                        </div>
                    )}
                </div>
            </Section>

            {/* Overview */}
            <Section className="border-border bg-surface border-b">
                <div className="max-w-3xl">
                    <p className="text-primary mb-4 text-sm font-semibold tracking-wide uppercase">
                        Vue d&apos;ensemble
                    </p>
                    <div className="text-foreground text-xl leading-relaxed lg:text-2xl">
                        <Markdown source={project.overview} variant="inline" />
                    </div>
                </div>
            </Section>

            {/* About Client */}
            <Section className="bg-light">
                <div className="max-w-3xl">
                    <p className="text-primary mb-4 text-sm font-semibold tracking-wide uppercase">
                        À propos du client
                    </p>
                    <div className="border-border bg-surface rounded-xl border p-8">
                        <div className="mb-6 flex items-center gap-4">
                            {project.client.logo && (
                                <div className="relative h-8 w-16 shrink-0">
                                    <Image
                                        src={project.client.logo}
                                        alt={`Logo ${project.client.name}`}
                                        fill
                                        sizes="64px"
                                        className="object-contain dark:invert"
                                        placeholder={project.client.logoMetadata?.blur ? 'blur' : 'empty'}
                                        blurDataURL={project.client.logoMetadata?.blur}
                                    />
                                </div>
                            )}
                            <h2 className="text-foreground text-2xl font-bold uppercase">{project.client.name}</h2>
                        </div>
                        <div className="text-foreground/80 space-y-4">
                            <div className="flex items-start gap-3">
                                <div className="bg-primary mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                                <div>
                                    <span className="text-foreground font-semibold">Secteur : </span>
                                    <Markdown source={project.client.sector} variant="inline" />
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="bg-primary mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                                <div>
                                    <span className="text-foreground font-semibold">Contexte : </span>
                                    <Markdown source={project.client.description} variant="inline" />
                                </div>
                            </div>
                        </div>
                        {hasMultipleProjects && (
                            <div className="border-border mt-6 border-t pt-6">
                                <Link
                                    href={`/projets?client=${project.client.slug}`}
                                    className="tap-target text-primary hover:text-primary-dark group inline-flex items-center gap-2 font-medium transition-colors"
                                >
                                    Voir les {clientProjects.length} projets {project.client.name}
                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </Section>

            {/* Challenge */}
            <Section className="border-border bg-surface border-t">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <h2 className="text-foreground mb-6 text-3xl font-bold lg:text-4xl">Le Défi</h2>
                        <p className="text-foreground/80 text-lg leading-relaxed">
                            <Markdown source={project.challenge.description} variant="inline" />
                        </p>
                    </div>
                    <div>
                        <p className="text-foreground mb-6 text-sm font-semibold tracking-wide uppercase">
                            Points Clés du Défi
                        </p>
                        <ul className="space-y-4">
                            {project.challenge.points.map((point, idx) => (
                                <li key={idx} className="flex items-start gap-3">
                                    <div className="bg-primary/10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
                                        <div className="bg-primary h-2 w-2 rounded-full" />
                                    </div>
                                    <span className="text-foreground">
                                        <Markdown source={point} variant="inline" />
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </Section>

            {/* Solution */}
            <Section className="bg-surface">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                    <div className="order-2 lg:order-1">
                        <p className="text-foreground mb-6 text-sm font-semibold tracking-wide uppercase">
                            Fonctionnalités Clés
                        </p>
                        <ul className="space-y-4">
                            {project.solution.points.map((point, idx) => (
                                <li key={idx} className="flex items-start gap-3">
                                    <div className="bg-primary/10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
                                        <div className="bg-primary h-2 w-2 rounded-full" />
                                    </div>
                                    <span className="text-foreground">
                                        <Markdown source={point} variant="inline" />
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="order-1 lg:order-2">
                        <h2 className="text-foreground mb-6 text-3xl font-bold lg:text-4xl">Notre Solution</h2>
                        <p className="text-foreground/80 text-lg leading-relaxed">
                            <Markdown source={project.solution.description} variant="inline" />
                        </p>
                    </div>
                </div>
            </Section>

            {/* Timeline: Engagement & Detailed Implementation */}
            <Section className="bg-light border-border border-t">
                <div className="mx-auto max-w-4xl">
                    {/* Section Header */}
                    <div className="mb-12 text-center">
                        <Badge variant="secondary" className="mb-4">
                            Notre intervention
                        </Badge>
                        <div className="mb-6 flex items-center justify-center gap-3">
                            <h2 className="text-foreground text-3xl font-bold lg:text-4xl">
                                {getEngagementTypeLabel(project.engagement.type)}
                            </h2>
                        </div>
                        <p className="text-foreground/80 mx-auto max-w-2xl text-lg leading-relaxed">
                            <Markdown source={project.engagement.description} variant="inline" />
                        </p>
                    </div>

                    <div className="space-y-6">
                        {/* Iterations Section */}
                        {project.iterations.length > 0 && (
                            <div className="border-border bg-surface rounded-xl border p-6">
                                <p className="text-foreground mb-4 flex items-center gap-2 text-sm font-semibold tracking-wide uppercase">
                                    <Calendar className="h-4 w-4" />
                                    Le projet en détails
                                </p>
                                <div>
                                    {project.iterations.map((iteration, idx) => (
                                        <div key={iteration.slug} className="flex gap-4">
                                            {project.iterations.length > 1 && (
                                                <div className="flex flex-col items-center">
                                                    <div className="bg-primary/10 text-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold">
                                                        {idx + 1}
                                                    </div>
                                                    {idx < project.iterations.length - 1 && (
                                                        <div className="bg-border mt-2 h-full w-0.5" />
                                                    )}
                                                </div>
                                            )}
                                            <div className={cn({ 'pb-6': idx < project.iterations.length - 1 })}>
                                                <div className="text-foreground mb-1 space-x-2 font-semibold">
                                                    <span>{iteration.title}</span>
                                                    <span className="text-foreground/80 mb-2 text-sm">
                                                        {iteration.date.toLocaleDateString('fr-FR', {
                                                            year: 'numeric',
                                                            month: 'long',
                                                        })}
                                                    </span>
                                                </div>

                                                <div className="text-foreground/80">
                                                    <article className="prose prose-sm max-w-none last:mb-0">
                                                        <Markdown source={iteration.content} />
                                                    </article>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Deliverables (for one-shot projects) */}
                        <div className="border-border bg-surface rounded-xl border p-6">
                            <p className="text-foreground mb-4 flex items-center gap-2 text-sm font-semibold tracking-wide uppercase">
                                <FileText className="h-4 w-4" />
                                Livrables
                            </p>
                            <ul className="grid gap-4 sm:grid-cols-2">
                                {project.engagement.deliverables.map((deliverable, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <div className="bg-primary/10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
                                            <div className="bg-primary h-2 w-2 rounded-full" />
                                        </div>
                                        <span className="text-foreground">
                                            <Markdown source={deliverable} variant="inline" />
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Technologies */}
            <Section className="border-border bg-surface border-t">
                <div className="mx-auto max-w-3xl">
                    <p className="text-foreground mb-6 text-center text-sm font-semibold tracking-wide uppercase">
                        Technologies utilisées
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                        {[...project.technologies]
                            .sort((a, b) => a.name.localeCompare(b.name))
                            .map((tech) => (
                                <Button
                                    as="a"
                                    key={tech.slug}
                                    size="sm"
                                    href={`/technologies/${tech.slug}`}
                                    variant="outline-primary"
                                    className="rounded-full"
                                >
                                    {tech.name}
                                </Button>
                            ))}
                    </div>
                </div>
            </Section>

            {/* Related projects: no dead end once the case study is read */}
            {relatedProjects.length > 0 && (
                <Section className="bg-light border-border border-t">
                    <SectionHeader
                        title="Projets similaires"
                        description="D'autres réalisations sur des besoins ou des technologies proches"
                    />
                    <CardGrid>
                        {relatedProjects.map((relatedProject) => (
                            <ProjectCard key={relatedProject.slug} project={relatedProject} />
                        ))}
                    </CardGrid>
                </Section>
            )}

            {/* CTA */}
            <ProjectsCTA
                title="Un projet similaire en tête ?"
                description="Discutons de vos objectifs et découvrez comment nous pouvons créer une solution sur mesure pour votre entreprise."
                primaryButton={{
                    text: 'Démarrer un projet',
                    href: '/contact',
                    variant: 'primary',
                    ctaLocation: 'project',
                }}
                secondaryButton={{
                    text: "Voir d'autres projets",
                    href: '/projets',
                    variant: 'outline-primary',
                }}
            />
        </>
    )
}
