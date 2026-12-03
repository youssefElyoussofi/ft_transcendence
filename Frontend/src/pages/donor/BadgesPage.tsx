import { useEffect, useState } from "react";
import Card from "../../shared_components/base/Card";
import { api } from "../../api";
import { useTranslation } from "react-i18next";
import type { Badge } from "../../api/types";
import { translateError } from "../../i18n/translateError";
import Notice from "../../shared_components/base/Notice";

function renderBadgeIcon(key: string) {
    const normalized = key.toLowerCase().replace(/[^a-z0-9]/g, '')

    switch (normalized) {
        case 'firstdrop':
            return (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
                </svg>
            )
        case 'regulardonor':
            return (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
            )
        case 'lifehero':
            return (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            )
        case 'reddropchampion':
            return (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 21h8m-4-4v4m-5-17h10v5a5 5 0 01-10 0V4zM4 6h3v3a3 3 0 01-3-3zm16 0h-3v3a3 3 0 003-3z" />
                </svg>
            )
        default:
            return (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
            )
    }
}

export default function Badge() {
    const { t, i18n } = useTranslation()
    const [badges, setBadges] = useState<Badge[]>([])
    const [donationsCount, setDonationsCount] = useState(0)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    useEffect(() => {
        let cancelled = false
        async function loadBadges() {
            try {
                setLoading(true)
                setError(null)
                const [badgeList, me] = await Promise.all([
                    api.badges.mine(),
                    api.auth.me(),
                ])
                if (!cancelled) {
                    setBadges(badgeList)
                    setDonationsCount(me?.donationsCount ?? 0)
                }
            } catch (err) {
                if (!cancelled) {
                    setError(translateError(err))
                }
            } finally {
                if (!cancelled) {
                    setLoading(false)
                }
            }
        }
        loadBadges()
        return () => {
            cancelled = true
        }
    }, [t])
    const formatUnlockDate = (iso: string) =>
        new Intl.DateTimeFormat(i18n.language, {
            dateStyle: 'medium',
        }).format(new Date(iso))

    const nextBadge = badges.find((b) => !b.unlocked) ?? null
    const donationsToNext = nextBadge
        ? Math.max(0, nextBadge.donationsRequiredToUnlockBadge - donationsCount)
        : 0
    return (
        <>
            <div className="flex flex-col">
                <h1 className="text-3xl font-bold text-slate-900">
                    {t('donor.badgesTitle', 'My badges')}
                </h1>
                <span className="text-sm text-slate-500 mt-1">
                    {t('donor.badgesSubtitle', 'Every donation counts. Keep going!')}
                </span>
            </div>
            {error && (
                <Notice kind="error">{error}</Notice>
            )}
            {loading ? (
                <Card className="p-6 mt-8 text-sm text-slate-400">
                    {t('common.loading', 'Loading...')}
                </Card>
            ) : (
                <>
                    <Card className="px-4 py-6 mt-8 flex flex-col">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex gap-3 items-center">
                                <div className="flex items-center justify-center h-14 w-14 rounded-xl shadow-md bg-brand-500 text-white shrink-0">
                                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
                                    </svg>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                                        {t('donor.donationsSoFar', 'Donations so far')}
                                    </span>
                                    <span className="font-bold text-3xl text-slate-800">
                                        {donationsCount}
                                    </span>
                                </div>
                            </div>
                            <div className="flex flex-col sm:items-end">
                                {nextBadge ? (
                                    <>
                                        <span className="font-semibold text-slate-800">
                                            {t('donor.nextBadge', {
                                                name: nextBadge.badgeDisplayName,
                                                defaultValue: `Next badge: ${nextBadge.badgeDisplayName}`,
                                            })}
                                        </span>
                                        <span className="text-slate-400 text-sm">
                                            {t('donor.donationsToNext', {
                                                count: donationsToNext,
                                                defaultValue: `${donationsToNext} more donation(s) to unlock it`,
                                            })}
                                        </span>
                                    </>
                                ) : (
                                    <span className="font-semibold text-green-600">
                                        {t('donor.allBadgesUnlocked', 'All badges unlocked!')}
                                    </span>
                                )}
                            </div>
                        </div>
                        {/* to back later}
                            {/* <div className="relative bg-slate-200 w-full rounded-full h-4 mt-4 overflow-hidden"> */}
                        {/* <div className="bg-brand-500 h-4 rounded-full transition-all duration-300"
                                    style={{ width: `${Math.min(100, Math.max(0, progress.progressPercent))}%` }} />
                            </div> */}
                    </Card>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                        {badges.map((badge) => (
                            <Card key={badge.id}
                                className={`p-5 flex flex-col items-center justify-between text-center transition-all ${badge.unlocked ? 'border-brand-200 bg-white' : 'opacity-60 grayscale bg-slate-50'}`} >
                                <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-red-50 text-brand-600 mb-3">
                                        {renderBadgeIcon(badge.badgeImageKey || badge.badgeDisplayName)}
                                </div>

                                <div>
                                    <h2 className="font-bold text-slate-900">{badge.badgeDisplayName}</h2>
                                    <p className="text-xs text-slate-500 mt-1">
                                        {t('donor.donationsRequired', {
                                            count: badge.donationsRequiredToUnlockBadge,
                                            defaultValue: `${badge.donationsRequiredToUnlockBadge} donation(s)`,
                                        })}
                                    </p>
                                </div>

                                <span className={`mt-4 px-3 py-1 rounded-full text-xs font-semibold ${badge.unlocked ? 'bg-green-100 text-green-700' : 'bg-slate-200 text-slate-600'}`}>
                                    {badge.unlocked && badge.unlockedAt ? formatUnlockDate(badge.unlockedAt) : t('donor.locked', 'Locked')}
                                </span>
                            </Card>
                        ))}
                    </div>
                </>
            )
            }
        </>
    )

}
