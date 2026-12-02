import { cn } from '@/utils/lib'

const MENU = ['Tableau de bord', 'Dossiers', 'Clients', 'Factures', 'Planning', 'Paramètres']
const KPIS = [
    { label: 'Dossiers en cours', value: '128' },
    { label: 'À valider', value: '14' },
    { label: 'Facturé ce mois', value: '42 k€' },
]
const BARS = [40, 65, 50, 80, 60, 90, 72]
const ROWS = [
    { status: 'En cours', tone: 'primary' },
    { status: 'À valider', tone: 'secondary' },
    { status: 'Terminé', tone: 'success' },
    { status: 'En cours', tone: 'primary' },
] as const

/**
 * A generic business application drawn in CSS (menu, key figures, chart, list), shown in a laptop frame.
 * Sized in container query units so the whole screen scales with the frame.
 */
export default function AppIllustration() {
    return (
        <figure className="m-0 flex flex-col gap-4">
            <div className="mx-auto w-full max-w-xl">
                <div className="mx-[5%] rounded-t-xl border-8 border-gray-800 bg-gray-800">
                    <div
                        role="img"
                        aria-label="Illustration d'une application de gestion : menu, indicateurs, graphique et liste de dossiers"
                        className="@container grid aspect-16/10 grid-cols-[21%_1fr] overflow-hidden rounded bg-light"
                    >
                        <div
                            aria-hidden="true"
                            className="bg-surface-dark flex flex-col gap-[1.1cqw] px-[1.6cqw] py-[2.2cqw] text-[1.55cqw] text-gray-300"
                        >
                            <span className="mb-[1.6cqw] flex items-center gap-[1cqw] text-[1.9cqw] font-bold text-white">
                                <span className="bg-secondary size-[2.6cqw] rounded-[0.8cqw]" />
                                Votre outil
                            </span>
                            {MENU.map((item, index) => (
                                <span
                                    key={item}
                                    className={cn(
                                        'flex items-center gap-[1cqw] rounded-[0.8cqw] px-[1.2cqw] py-[1cqw]',
                                        {
                                            'bg-primary text-white': index === 0,
                                        }
                                    )}
                                >
                                    <span className="size-[1.6cqw] rounded-[0.4cqw] bg-current opacity-50" />
                                    {item}
                                </span>
                            ))}
                        </div>
                        <div aria-hidden="true" className="flex min-w-0 flex-col gap-[1.8cqw] px-[2.4cqw] py-[2cqw]">
                            <div className="flex items-center justify-between">
                                <span className="bg-surface border-border h-[3.4cqw] w-[45%] rounded-[0.8cqw] border" />
                                <span className="bg-primary/20 size-[3.4cqw] rounded-full" />
                            </div>
                            <span className="text-foreground text-[2.6cqw] font-bold">Tableau de bord</span>
                            <div className="grid grid-cols-3 gap-[1.6cqw]">
                                {KPIS.map((kpi) => (
                                    <span
                                        key={kpi.label}
                                        className="bg-surface border-border flex flex-col gap-[0.4cqw] rounded-[1cqw] border p-[1.6cqw]"
                                    >
                                        <span className="text-muted text-[1.4cqw]">{kpi.label}</span>
                                        <span className="text-foreground text-[2.8cqw] font-bold">{kpi.value}</span>
                                    </span>
                                ))}
                            </div>
                            <div className="grid min-h-0 flex-1 grid-cols-[5fr_4fr] gap-[1.6cqw]">
                                <span className="bg-surface border-border flex flex-col gap-[1.2cqw] rounded-[1cqw] border p-[1.6cqw]">
                                    <span className="text-foreground/80 text-[1.4cqw] font-bold">Activité</span>
                                    <span className="border-border flex flex-1 items-end gap-[1.2cqw] border-b">
                                        {BARS.map((height, index) => (
                                            <span
                                                key={index}
                                                style={{ height: `${height}%` }}
                                                className={cn('flex-1 rounded-t-[0.5cqw]', {
                                                    'bg-primary': index % 2 === 1,
                                                    'bg-primary/40': index % 2 === 0,
                                                })}
                                            />
                                        ))}
                                    </span>
                                </span>
                                <span className="bg-surface border-border flex flex-col gap-[0.4cqw] rounded-[1cqw] border p-[1.6cqw]">
                                    <span className="text-foreground/80 text-[1.4cqw] font-bold">
                                        Derniers dossiers
                                    </span>
                                    {ROWS.map((row, index) => (
                                        <span
                                            key={index}
                                            className="border-border flex items-center justify-between gap-[1cqw] border-b py-[0.7cqw]"
                                        >
                                            <span className="bg-border h-[1.2cqw] w-[55%] rounded-[0.4cqw]" />
                                            <span
                                                className={cn(
                                                    'rounded-full px-[1cqw] py-[0.3cqw] text-[1.25cqw] font-bold',
                                                    {
                                                        'bg-primary/15 text-primary': row.tone === 'primary',
                                                        'bg-secondary/30 text-secondary-dark': row.tone === 'secondary',
                                                        'bg-success/15 text-success': row.tone === 'success',
                                                    }
                                                )}
                                            >
                                                {row.status}
                                            </span>
                                        </span>
                                    ))}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="relative h-4 rounded-t-sm rounded-b-xl bg-gray-900 dark:bg-gray-700">
                    <span className="absolute top-0 left-1/2 block h-2 w-24 -translate-x-1/2 rounded-b-xl bg-gray-800" />
                </div>
            </div>
            <figcaption className="text-foreground/70 text-center text-sm">
                Votre activité, vos écrans, vos règles&nbsp;: chaque application est dessinée pour son métier.
            </figcaption>
        </figure>
    )
}
