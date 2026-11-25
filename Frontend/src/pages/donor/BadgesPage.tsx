import { useEffect, useState } from "react";
import Card from "../../shared_components/base/Card";
import type { BadgeProgress } from "../../api/types";
import { api, ApiError } from "../../api";
import { useTranslation } from "react-i18next";

export default function Badge() {
    const { t, i18n } = useTranslation()
    const [progress, setProgress] = useState<BadgeProgress | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    useEffect(() => {
        let cancelled = false
        async function loadBadges() {
            try {
                setLoading(true)
                setError(null)
                const data = await api.badges.mine()
                if (!cancelled) {
                    setProgress(data)
                }
            } catch (err) {
                if (!cancelled) {
                    const code = err instanceof ApiError ? err.code : 'NETWORK'
                    setError(t(`errors.${code}`))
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
                <div className="mt-6 p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
                    {error}
                </div>
            )}
            {loading ? (
                <Card className="p-6 mt-8 text-sm text-slate-400">
                    {t('common.loading', 'Loading...')}
                </Card>
            ) : (
                progress && (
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
                                            {progress.donationsCount}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex flex-col sm:items-end">
                                    {progress.nextBadge ? (
                                        <>
                                            <span className="font-semibold text-slate-800">
                                                {t('donor.nextBadge', {
                                                    name: progress.nextBadge.badgeDisplayName,
                                                    defaultValue: `Next badge: ${progress.nextBadge.badgeDisplayName}`,
                                                })}
                                            </span>
                                            <span className="text-slate-400 text-sm">
                                                {t('donor.donationsToNext', {
                                                    count: progress.donationsToNext,
                                                    defaultValue: `${progress.donationsToNext} more donation(s) to unlock it`,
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
                            {progress.badges.map((badge) => (
                                <Card key={badge.id}
                                    className={`p-5 flex flex-col items-center justify-between text-center transition-all ${badge.unlocked ? 'border-brand-200 bg-white' : 'opacity-60 grayscale bg-slate-50'}`} >
                                    <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-red-50 text-brand-600 mb-3">
                                        <img src={badge.badgeImageWebLink} alt={badge.badgeDisplayName} className="w-10 h-10 object ntain"
                                            onError={(e) => { e.currentTarget.style.display = 'none' }}
                                        />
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
            )}
        </>
    )
}