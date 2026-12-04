import Link from 'next/link'

import FadeInWhenVisible from '@/components/ui/fade-in-when-visible'
import Section from '@/components/ui/section'
import type { ClientLinkData, Project } from '@/utils/project'

interface LongTermClient {
    clientSlug: string
    /** Name shown on the page, when it differs from the client's (a group, or the end customer) */
    label: string
    description: string
}

// Clients whose applications we have been running for years; the start year comes from their first project
const LONG_TERM_CLIENTS: LongTermClient[] = [
    {
        clientSlug: 'latecoere',
        label: 'Latécoère',
        description: 'Applications de cycle de vie produits, aéronautique',
    },
    {
        clientSlug: 'stillgeek',
        label: 'Airbus, avec Stillgeek',
        description: 'Support marketing, gestion documentaire, exports Salesforce',
    },
    {
        clientSlug: 'cimalis',
        label: 'Locades',
        description: 'Gestion locative, dossiers de candidature, flux SEPA, mandats de travaux, suivi énergétique…',
    },
    {
        clientSlug: 'one-online',
        label: 'One Online',
        description: "Facturation et CRM, pages d'atterrissage",
    },
    {
        clientSlug: 'noous',
        label: 'Noous',
        description: 'Formation, refacturation, onboarding RH, facturation',
    },
    {
        clientSlug: 'scan4all',
        label: 'Scan4All',
        description: 'Gestion des commandes, API de licences',
    },
]

interface LongTermClientsProps {
    projects: Project[]
    clientLinks: Map<string, ClientLinkData>
}

export default function LongTermClients({ projects, clientLinks }: LongTermClientsProps) {
    const supportedCount = projects.filter((project) => project.engagement.type === 'continuous_support').length
    const clients = LONG_TERM_CLIENTS.flatMap((client) => {
        const clientProjects = projects.filter((project) => project.client.slug === client.clientSlug)
        if (clientProjects.length === 0) {
            return []
        }
        const since = Math.min(...clientProjects.map((project) => project.date.getFullYear()))
        const link = clientLinks.get(client.clientSlug)?.link ?? '/projets'
        return [{ ...client, since, link, projectCount: clientProjects.length }]
    })

    return (
        <Section id="clients" className="bg-primary-dark text-white">
            <div className="grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-14">
                <FadeInWhenVisible className="flex flex-col gap-5">
                    <span className="text-secondary text-sm font-bold tracking-wide uppercase">
                        Une relation qui dure
                    </span>
                    <h2 className="mb-0 text-3xl font-bold text-balance lg:text-4xl">
                        Nos clients nous confient leurs applications sur la durée
                    </h2>
                    <p className="mb-0 text-lg text-white/80">
                        Le meilleur indicateur d'un logiciel sur mesure réussi, c'est ce qui se passe après la mise en
                        production. Sur nos {projects.length} projets, {supportedCount} sont accompagnés en
                        continu&nbsp;: corrections, montées de version et nouvelles fonctionnalités, livrées sans
                        interruption de service.
                    </p>
                    <Link
                        href="/projets"
                        className="tap-target font-bold text-white underline underline-offset-4 hover:text-secondary"
                    >
                        Voir tous les projets
                    </Link>
                </FadeInWhenVisible>
                <FadeInWhenVisible delay={0.1}>
                    <ul className="border-t border-white/20">
                        {clients.map((client) => (
                            <li
                                key={client.clientSlug}
                                className="grid gap-x-6 gap-y-1 border-b border-white/20 py-4 sm:grid-cols-[minmax(0,1.1fr)_7rem_minmax(0,1.6fr)] sm:items-baseline"
                            >
                                <Link
                                    href={client.link}
                                    className="tap-target text-lg font-bold text-white hover:text-secondary"
                                >
                                    {client.label}
                                </Link>
                                <span className="text-secondary text-sm tabular-nums">depuis {client.since}</span>
                                <span className="text-white/75">
                                    {client.projectCount > 1 && `${client.projectCount} projets\u00a0: `}
                                    {client.description}
                                </span>
                            </li>
                        ))}
                    </ul>
                </FadeInWhenVisible>
            </div>
        </Section>
    )
}
