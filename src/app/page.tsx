import type { Metadata } from 'next'

import CustomSoftwareSigns from '@/components/home/custom-software-signs'
import ExistingAppServices from '@/components/home/existing-app-services'
import HomeFaq from '@/components/home/home-faq'
import HomeHero from '@/components/home/home-hero'
import LongTermClients from '@/components/home/long-term-clients'
import Methodology from '@/components/home/methodology'
import TechnicalQuality from '@/components/home/technical-quality'
import WhatWeBuild from '@/components/home/what-we-build'
import JsonLd from '@/components/json-ld'
import { generateLocalBusinessSchema, generateServicesSchema, generateWebPageSchema } from '@/lib/schemas'
import { getAllProjects, getClientLinksData } from '@/utils/project'
import { getAllServices } from '@/utils/service'
import { getCanonicalUrl } from '@/utils/url'

export const metadata: Metadata = {
    title: `Développement d'applications Web & PHP à Toulouse - SILARHI`,
    description: `Développement d'applications Web à Toulouse et en France. Donnez vie à vos idées d'applications responsive & mobiles. Devis rapide et gratuit.`,
    alternates: {
        canonical: getCanonicalUrl(),
    },
}

// The page tells one story: custom business software first (what, when, examples, proof, method, tech, FAQ),
// then the services for an application that already exists
export default async function Page() {
    const [projects, services, clientLinks] = await Promise.all([
        getAllProjects(),
        getAllServices(),
        getClientLinksData(),
    ])

    const homepageSchemas = [
        generateLocalBusinessSchema(),
        generateWebPageSchema({
            name: "Développement d'applications Web & PHP à Toulouse - SILARHI",
            description:
                "Développement d'applications Web à Toulouse et en France. Donnez vie à vos idées d'applications responsive & mobiles.",
            url: getCanonicalUrl(),
            type: 'WebPage',
        }),
        ...generateServicesSchema(),
    ]

    return (
        <>
            <JsonLd data={homepageSchemas} />
            <HomeHero />
            <CustomSoftwareSigns />
            <WhatWeBuild projectCount={projects.length} />
            <LongTermClients projects={projects} clientLinks={clientLinks} />
            <ExistingAppServices services={services} />
            <Methodology />
            <TechnicalQuality />
            <HomeFaq />
        </>
    )
}
