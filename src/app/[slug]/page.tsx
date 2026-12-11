import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import HeroSection from '@/components/hero-section'
import JsonLd from '@/components/json-ld'
import Markdown from '@/components/markdown'
import OpenSourcePackages from '@/components/open-source-packages'
import ProjectList from '@/components/project-list'
import ProjectsCTA from '@/components/projects-cta'
import TableOfContents from '@/components/table-of-contents'
import Badge from '@/components/ui/badge'
import Button from '@/components/ui/button'
import FadeInWhenVisible from '@/components/ui/fade-in-when-visible'
import { ArrowRight } from '@/components/ui/icons'
import Section from '@/components/ui/section'
import SectionHeader from '@/components/ui/section-header'
import { generateServiceFaqSchema, generateServicePageSchema, generateServiceSchema } from '@/lib/schemas/service'
import { cn } from '@/utils/lib'
import { getMarkdownHeadings } from '@/utils/markdown-headings'
import { getPackagesBySlugs } from '@/utils/open-source'
import { getProjectBySlug, getProjectsByTechnology, type Project } from '@/utils/project'
import { getAllServiceSlugs, getServiceBySlug, type Service } from '@/utils/service'
import { getTechnologyBySlug } from '@/utils/technology'
import { getCanonicalUrl } from '@/utils/url'

interface ServicePageProps {
    params: Promise<{
        slug: string
    }>
}

// Only the published services exist at this level: any other slug is a 404, never a server render
export const dynamicParams = false

export async function generateStaticParams() {
    const slugs = getAllServiceSlugs()
    return slugs.map((slug) => ({
        slug,
    }))
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
    const { slug } = await params
    const service = await getServiceBySlug(slug)

    if (!service) {
        return {
            title: 'Service non trouvé - SILARHI',
        }
    }

    return {
        title: `${service.meta_title} | SILARHI`,
        description: service.meta_description,
        alternates: {
            canonical: getCanonicalUrl(`/${slug}`),
        },
    }
}

// Resolve the case studies referenced by a service, newest first; a typo in the front matter must fail the build, not hide a card
async function getServiceProjects(slugs: string[]): Promise<Project[]> {
    const projects = await Promise.all(slugs.map((slug) => getProjectBySlug(slug)))

    return projects
        .map((project, index) => {
            if (!project) {
                throw new Error(`Unknown project "${slugs[index]}" referenced by a service page`)
            }
            return project
        })
        .sort((a, b) => b.date.getTime() - a.date.getTime())
}

// A table of contents only helps on a page with a few sections
const MIN_TOC_HEADINGS = 3

// Only the latest case studies are shown, as on the technology pages: the project pages stay the reference for each one
const MAX_PROJECTS_DISPLAY = 3

// The custom heading is written for a full section: a page listing fewer projects falls back to the generic one
function getProjectsTitle(service: Service, count: number): string {
    if (service.projects_title && count === MAX_PROJECTS_DISPLAY) {
        return service.projects_title
    }
    return count > 1 ? `Nos ${count} derniers projets` : 'Notre dernier projet'
}

interface ProjectsLink {
    href: string
    label: string
}

// "See more" target: the projects of the service's main technology (its first one) when there are more of them than shown
async function getProjectsLink(service: Service, shown: number, total: number): Promise<ProjectsLink | null> {
    const [technologySlug] = service.technologies
    if (technologySlug) {
        const technology = await getTechnologyBySlug(technologySlug)
        const technologyProjects = await getProjectsByTechnology(technologySlug)
        if (technology && technologyProjects.length > shown) {
            return {
                href: `/projets?technology=${technologySlug}`,
                label: `Voir nos ${technologyProjects.length} projets ${technology.name}`,
            }
        }
    }

    return total > shown ? { href: '/projets', label: 'Voir tous nos projets' } : null
}

export default async function ServicePage({ params }: ServicePageProps) {
    const { slug } = await params
    const service = await getServiceBySlug(slug)

    if (!service) {
        notFound()
    }

    const allProjects = await getServiceProjects(service.projects)
    const projects = allProjects.slice(0, MAX_PROJECTS_DISPLAY)
    const packages = getPackagesBySlugs(service.packages)
    const projectsLink = await getProjectsLink(service, projects.length, allProjects.length)
    const headings = getMarkdownHeadings(service.content)
    const showToc = headings.length >= MIN_TOC_HEADINGS

    // Generate service page schemas (the FAQ block is only emitted when questions are visible on the page)
    const serviceSchemas = [
        generateServicePageSchema(service),
        generateServiceSchema(service),
        ...(service.faq.length > 0 ? [generateServiceFaqSchema(service)] : []),
    ]

    return (
        <>
            <JsonLd data={serviceSchemas} />
            <HeroSection
                pretitle={<Badge variant="secondary">{service.category ?? 'Service'}</Badge>}
                title={service.title}
                description={service.excerpt}
                className="border-0"
            >
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Button
                        as="a"
                        size="lg"
                        href="/contact"
                        data-analytics-event="cta"
                        data-analytics-location="service-hero"
                    >
                        Parler de votre projet
                    </Button>
                    {projects.length > 0 && (
                        <Button as="a" size="lg" href="#realisations" variant="outline-primary">
                            Voir nos réalisations
                        </Button>
                    )}
                </div>
            </HeroSection>

            {/* Overview: the one-paragraph definition of the service */}
            <Section className="border-border bg-surface border-b pt-0 lg:pt-0">
                <div className="max-w-3xl">
                    <h2 className="text-primary mb-4 text-sm font-semibold tracking-wide uppercase">
                        Vue d&apos;ensemble
                    </h2>
                    <div className="text-foreground text-xl leading-relaxed lg:text-2xl">
                        <Markdown source={service.intro} variant="inline" autoLinkTechnologies={false} />
                    </div>
                </div>
            </Section>

            {/* Editorial content authored in the MDX body, with its H2 sections listed aside on large screens */}
            <Section className="bg-surface">
                <div
                    className={cn({
                        'lg:grid lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-12 xl:gap-16': showToc,
                    })}
                >
                    <div className="max-w-3xl [&_h2]:scroll-mt-24 [&_h2]:text-foreground [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-bold [&_h2:first-child]:mt-0 lg:[&_h2]:text-3xl [&_h3]:text-foreground [&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-xl [&_h3]:font-semibold [&_p]:text-foreground/80 [&_p]:mb-4 [&_p]:text-lg [&_p]:leading-relaxed [&_li]:text-foreground/80 [&_li]:text-lg [&_li]:leading-relaxed [&_strong]:text-foreground [&_strong]:font-semibold [&_table]:my-6 [&_table]:block [&_table]:overflow-x-auto [&_th]:border-border [&_th]:border-b [&_th]:py-2 [&_th]:pr-4 [&_th]:text-left [&_th]:font-semibold [&_td]:border-border [&_td]:text-foreground/80 [&_td]:border-b [&_td]:py-2 [&_td]:pr-4 [&_td]:align-top">
                        <Markdown source={service.content} />
                    </div>
                    {showToc && (
                        <aside className="hidden lg:block">
                            <TableOfContents items={headings} />
                        </aside>
                    )}
                </div>
            </Section>

            {projects.length > 0 && (
                <Section id="realisations" className="bg-light border-border scroll-mt-20 border-y">
                    <SectionHeader
                        eyebrow="Nos réalisations"
                        title={getProjectsTitle(service, projects.length)}
                        description={
                            service.projects_subtitle ??
                            'Des projets livrés et maintenus dans la durée pour ce type de besoin'
                        }
                    />
                    <ProjectList projects={projects} />

                    {projectsLink && (
                        <div className="mt-12 text-center">
                            <Link
                                href={projectsLink.href}
                                className="tap-target text-primary hover:text-primary-dark group inline-flex items-center gap-2 text-lg font-medium transition-colors"
                            >
                                {projectsLink.label}
                                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                            </Link>
                        </div>
                    )}
                </Section>
            )}

            {packages.length > 0 && (
                <Section className="bg-surface border-border border-b">
                    <SectionHeader
                        eyebrow="Open source"
                        title="Nos outils open source"
                        description="Les bibliothèques que nous avons écrites pour ces projets, publiées et documentées"
                    />
                    <OpenSourcePackages packages={packages} />
                </Section>
            )}

            {service.faq.length > 0 && (
                <Section className="bg-surface">
                    <SectionHeader eyebrow="FAQ" title="Questions fréquentes" />
                    <FadeInWhenVisible>
                        <div className="bg-surface dark:bg-surface-elevated border-border divide-border mx-auto max-w-3xl divide-y rounded-2xl border shadow-sm">
                            {service.faq.map((item) => (
                                <div key={item.question} className="p-6 lg:p-8">
                                    <h3 className="text-foreground mb-2 text-lg font-semibold">{item.question}</h3>
                                    <p className="text-foreground/80 mb-0 leading-relaxed">{item.answer}</p>
                                </div>
                            ))}
                        </div>
                    </FadeInWhenVisible>
                </Section>
            )}

            <ProjectsCTA title={service.cta.title} description={service.cta.description} />
        </>
    )
}
