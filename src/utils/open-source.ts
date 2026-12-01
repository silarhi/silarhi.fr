/**
 * Open-source packages maintained by SILARHI, hosted on github.com/silarhi/<slug>, most of them documented on their
 * own site at https://<slug>.silarhi.dev.
 *
 * The English registry of these sites is `packages.js` in github.com/silarhi/docs-kit: when a package gets its site,
 * add it there, then drop its `docsSite: false` here.
 */
export interface OpenSourcePackage {
    slug: string
    name: string
    description: string
    /** `false` while the package has no documentation site yet: its links then go to its GitHub README. */
    docsSite?: false
    /** Composer package name, on Packagist. */
    composer?: string
    /** Docker image, on Docker Hub, for a package not distributed with Composer. */
    dockerImage?: string
    /** Slugs of the technology pages (`content/technologies`) that list the package. */
    technologies: string[]
}

export const OPEN_SOURCE_PACKAGES: OpenSourcePackage[] = [
    {
        slug: 'picasso-bundle',
        name: 'Picasso Bundle',
        description:
            'Images responsives pour Symfony : un composant Twig génère AVIF, WebP, srcset, placeholder flouté et lazy loading, avec Glide ou Imgix.',
        composer: 'silarhi/picasso-bundle',
        technologies: ['symfony', 'twig', 'php'],
    },
    {
        slug: 'tabler-ux-components',
        name: 'Tabler UX Components',
        description:
            'Composants Twig UX aux couleurs de Tabler pour Symfony, composables sur le modèle de shadcn : alertes, cartes, modales, menus…',
        composer: 'silarhi/tabler-ux-components',
        technologies: ['symfony', 'twig', 'bootstrap'],
    },
    {
        slug: 'turbo-bundle',
        name: 'Turbo Bundle',
        description:
            'Outils Hotwire Turbo : un orchestrateur de cycle de vie côté navigateur et le suivi des redirections dans les frames côté Symfony.',
        composer: 'silarhi/turbo-bundle',
        technologies: ['symfony', 'twig'],
    },
    {
        slug: 'ux-icons-js-bundle',
        name: 'UX Icons JS Bundle',
        description:
            'Les icônes Symfony UX Icons en JavaScript, React et Vue, avec les mêmes attributs et la même configuration que ux_icon().',
        composer: 'silarhi/ux-icons-js-bundle',
        technologies: ['symfony', 'react'],
    },
    {
        slug: 'llms-txt-bundle',
        name: 'LLMs.txt Bundle',
        description:
            'Génère, exporte et sert le fichier llms.txt d’une application Symfony, pour la rendre lisible par les moteurs de réponse IA.',
        composer: 'silarhi/llms-txt-bundle',
        technologies: ['symfony', 'php'],
    },
    {
        slug: 'cap-bundle',
        name: 'Cap Bundle',
        description:
            'Le CAPTCHA Cap (trycap.dev), auto-hébergé et sans Google, dans les formulaires Symfony : un type de champ, une contrainte de validation et un widget compatible Turbo.',
        composer: 'silarhi/cap-bundle',
        technologies: ['symfony', 'php'],
    },
    {
        slug: 'voter-bundle',
        name: 'Voter Bundle',
        description:
            'Les règles des voters Symfony écrites en attribut PHP sur la méthode qui les décide, puis compilées avec le conteneur.',
        docsSite: false,
        composer: 'silarhi/voter-bundle',
        technologies: ['symfony', 'php'],
    },
    {
        slug: 'app-js-bundle',
        name: 'App JS Bundle',
        description:
            'Le pont entre Symfony et le JavaScript de l’application : initialisation par page en Twig, enums, constantes et formulaires PHP exportés en TypeScript.',
        docsSite: false,
        composer: 'silarhi/app-js-bundle',
        technologies: ['symfony', 'twig'],
    },
    {
        slug: 'cursor-pagination',
        name: 'Cursor Pagination',
        description:
            'Pagination par curseur (keyset) pour Doctrine ORM : parcourt de grandes tables en lots à vitesse constante.',
        composer: 'silarhi/cursor-pagination',
        technologies: ['php', 'symfony'],
    },
    {
        slug: 'cfonb-parser',
        name: 'CFONB Parser',
        description:
            'Lecture des relevés et virements bancaires au format CFONB 120 et 240 en PHP, sans aucune dépendance.',
        composer: 'silarhi/cfonb-parser',
        technologies: ['php', 'ebics'],
    },
    {
        slug: 'caf-parser',
        name: 'CAF Parser',
        description: 'Lecture des fichiers de paiement LA44ZZ de la CAF (Caisse d’Allocations Familiales) en PHP.',
        composer: 'silarhi/caf-parser',
        technologies: ['php'],
    },
    {
        slug: 'qif-library',
        name: 'QIF Library',
        description: 'Lecture et écriture de fichiers QIF (Quicken Interchange Format) en PHP.',
        composer: 'silarhi/qif-library',
        technologies: ['php'],
    },
    {
        slug: 'docker-php',
        name: 'Docker PHP',
        description:
            'Images Docker PHP 8.2 à 8.6 prêtes pour la production : Apache, FrankenPHP, variantes Symfony et images CI Alpine.',
        docsSite: false,
        dockerImage: 'silarhi/php-apache',
        technologies: ['docker', 'php'],
    },
]

export const getGitHubUrl = (pkg: OpenSourcePackage) => `https://github.com/silarhi/${pkg.slug}`

export const getDocsUrl = (pkg: OpenSourcePackage) =>
    pkg.docsSite === false ? `${getGitHubUrl(pkg)}#readme` : `https://${pkg.slug}.silarhi.dev`

// Where the package is installed from: Packagist, or Docker Hub for an image
export const getRegistryLink = (pkg: OpenSourcePackage) => {
    if (pkg.composer) {
        return { name: 'Packagist', url: `https://packagist.org/packages/${pkg.composer}` }
    }
    if (pkg.dockerImage) {
        return { name: 'Docker Hub', url: `https://hub.docker.com/r/${pkg.dockerImage}` }
    }
    return undefined
}

export const getPackagesByTechnology = (technology: string) =>
    OPEN_SOURCE_PACKAGES.filter((pkg) => pkg.technologies.includes(technology))

// Resolve package slugs listed in content; a typo must fail the build, not hide a card
export const getPackagesBySlugs = (slugs: string[]) =>
    slugs.map((slug) => {
        const pkg = OPEN_SOURCE_PACKAGES.find((candidate) => candidate.slug === slug)
        if (!pkg) {
            throw new Error(`Unknown open-source package "${slug}"`)
        }
        return pkg
    })
