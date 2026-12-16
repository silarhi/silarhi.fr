import CardGrid from '@/components/ui/card-grid'
import { ArrowRight } from '@/components/ui/icons'
import { cn } from '@/utils/lib'
import { getDocsUrl, getGitHubUrl, getRegistryLink, type OpenSourcePackage } from '@/utils/open-source'

export interface OpenSourcePackagesProps {
    packages: OpenSourcePackage[]
}

// `rel` without `noreferrer`: the documentation sites see the visits coming from silarhi.fr in their analytics
export default function OpenSourcePackages({ packages }: OpenSourcePackagesProps) {
    return (
        <CardGrid>
            {packages.map((pkg) => {
                const registry = getRegistryLink(pkg)

                return (
                    <article
                        key={pkg.slug}
                        className="bg-surface dark:bg-surface-elevated border-border flex flex-col rounded-2xl border p-6 shadow-sm"
                    >
                        <h3 className="text-foreground mb-3 text-lg font-semibold">
                            <a
                                href={getDocsUrl(pkg)}
                                target="_blank"
                                rel="noopener"
                                className="tap-target hover:text-primary"
                            >
                                {pkg.name}
                            </a>
                        </h3>
                        <p className="text-foreground/80 mb-6 grow">{pkg.description}</p>
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                            {pkg.docsSite !== false && (
                                <a
                                    href={getDocsUrl(pkg)}
                                    target="_blank"
                                    rel="noopener"
                                    className="text-primary hover:text-primary-dark tap-target group inline-flex min-h-6 items-center gap-1.5 font-medium"
                                >
                                    Documentation
                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </a>
                            )}
                            <a
                                href={getGitHubUrl(pkg)}
                                target="_blank"
                                rel="noopener"
                                className={cn('tap-target inline-flex min-h-6 items-center', {
                                    'text-foreground/80 hover:text-primary': pkg.docsSite !== false,
                                    'text-primary hover:text-primary-dark group gap-1.5 font-medium':
                                        pkg.docsSite === false,
                                })}
                            >
                                GitHub
                                {pkg.docsSite === false && (
                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                )}
                            </a>
                            {registry && (
                                <a
                                    href={registry.url}
                                    target="_blank"
                                    rel="noopener"
                                    className="text-foreground/80 hover:text-primary tap-target inline-flex min-h-6 items-center"
                                >
                                    {registry.name}
                                </a>
                            )}
                        </div>
                    </article>
                )
            })}
        </CardGrid>
    )
}
