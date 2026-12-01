import { describe, expect, it } from 'vitest'

import {
    getDocsUrl,
    getGitHubUrl,
    getPackagesBySlugs,
    getRegistryLink,
    OPEN_SOURCE_PACKAGES,
    type OpenSourcePackage,
} from './open-source'

const pkg = (overrides: Partial<OpenSourcePackage> = {}): OpenSourcePackage => ({
    slug: 'foo-bundle',
    name: 'Foo Bundle',
    description: 'Foo',
    composer: 'silarhi/foo-bundle',
    technologies: ['php'],
    ...overrides,
})

describe('OPEN_SOURCE_PACKAGES', () => {
    it('has unique slugs and a registry for every package', () => {
        const slugs = OPEN_SOURCE_PACKAGES.map(({ slug }) => slug)
        expect(new Set(slugs).size).toBe(slugs.length)
        for (const entry of OPEN_SOURCE_PACKAGES) {
            expect(getRegistryLink(entry), entry.slug).toBeDefined()
        }
    })
})

describe('getDocsUrl', () => {
    it('points to the documentation site, or to the GitHub README without one', () => {
        expect(getDocsUrl(pkg())).toBe('https://foo-bundle.silarhi.dev')
        expect(getDocsUrl(pkg({ docsSite: false }))).toBe('https://github.com/silarhi/foo-bundle#readme')
        expect(getGitHubUrl(pkg())).toBe('https://github.com/silarhi/foo-bundle')
    })
})

describe('getRegistryLink', () => {
    it('prefers Packagist, then Docker Hub', () => {
        expect(getRegistryLink(pkg())).toEqual({
            name: 'Packagist',
            url: 'https://packagist.org/packages/silarhi/foo-bundle',
        })
        expect(getRegistryLink(pkg({ composer: undefined, dockerImage: 'silarhi/foo' }))).toEqual({
            name: 'Docker Hub',
            url: 'https://hub.docker.com/r/silarhi/foo',
        })
        expect(getRegistryLink(pkg({ composer: undefined }))).toBeUndefined()
    })
})

describe('getPackagesBySlugs', () => {
    it('keeps the order of the slugs and fails on an unknown one', () => {
        expect(getPackagesBySlugs(['qif-library', 'cfonb-parser']).map(({ slug }) => slug)).toEqual([
            'qif-library',
            'cfonb-parser',
        ])
        expect(() => getPackagesBySlugs(['nope'])).toThrow('Unknown open-source package "nope"')
    })
})
