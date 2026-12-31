'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Share2 } from 'lucide-react'
import { StreakBadge } from '@/components/StreakBadge'
import { StreakMilestone } from '@/components/StreakMilestone'
import { BadgeGrid, BadgeStrip, BadgeToastWatcher } from '@/components/BadgeDisplay'
import { useAuthStatus } from '@/hooks/useAuthStatus'
import { useStreak, FREEZE_COST_PTS } from '@/hooks/useStreak'
import { useWallet } from '@/hooks/useWallet'
import { useBadges } from '@/hooks/useBadges'
import { useToast } from '@/components/ui/toast'
import { PageShell } from '@/components/ui/page-shell'
import { PageHeader } from '@/components/ui/page-header'
import { EmptyState } from '@/components/ui/empty-state'
import { LoadingState } from '@/components/ui/loading-state'
import { LinkButton } from '@/components/LinkButton'
import { UnderlineTabs } from '@/components/ui/underline-tabs'

type TabId = 'activity' | 'predictions' | 'issues' | 'badges'

function ActivityTab() {
  return (
    <EmptyState
      variant="no-data"
      title="No activity history yet"
      description="Personal activity is not tracked on this page yet."
      action={<Link href="/issues" className="text-sm underline">Browse issues</Link>}
    />
  )
}

function PredictionsTab() {
  return (
    <EmptyState
      variant="no-forecasts"
      title="Predictions are not listed here yet"
      description="Open Markets to place a free-points forecast."
      action={<Link href="/markets" className="text-sm underline">Open Markets</Link>}
    />
  )
}

function IssuesTab() {
  return (
    <EmptyState
      variant="no-data"
      title="Personal issue tracking is not available yet"
      description="National issue grades are not shown. No verified civic pillar scores are available."
      action={<Link href="/issues" className="text-sm underline">Explore issues</Link>}
    />
  )
}

function BadgesTab() {
  const { earnedDefs } = useBadges()
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Badges are earned by taking consistent civic actions on this device.
      </p>
      {earnedDefs.length === 0 ? (
        <EmptyState variant="no-data" title="No badges yet" description="Check in daily to start earning." />
      ) : (
        <BadgeGrid showLocked />
      )}
    </div>
  )
}

function StreakSection() {
  const { streak, recordAction, buyFreeze, clearMilestone } = useStreak()
  const { balance, deductPoints, addPoints, hydrated } = useWallet()
  const { toast } = useToast()

  function handleBuyFreeze() {
    const ok = buyFreeze(() => deductPoints(FREEZE_COST_PTS))
    if (ok) {
      toast(`Streak freeze purchased. You now have ${streak.freezesAvailable + 1} freeze${streak.freezesAvailable + 1 !== 1 ? 's' : ''}.`, 'success')
    } else {
      toast(`Not enough points. You need ${FREEZE_COST_PTS.toLocaleString()} pts.`, 'info')
    }
  }

  function handleRecordAction() {
    const { newCount, isMilestone } = recordAction()
    if (newCount > 0 && isMilestone) {
      const BONUSES: Record<number, number> = { 7: 250, 30: 1000, 100: 5000 }
      const bonus = BONUSES[newCount] ?? 0
      if (bonus > 0) addPoints(bonus)
    }
  }

  return (
    <section className="border border-border bg-card p-5">
      {streak.milestoneReached && (
        <StreakMilestone count={streak.milestoneReached} onDismiss={clearMilestone} />
      )}
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-micro-label">Daily streak</p>
          <p className="tabular-nums mt-2 font-heading text-4xl text-foreground">
            {streak.count}
            <span className="ml-2 text-base text-muted-foreground">days</span>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {streak.isActiveToday ? 'Active today' : 'No action yet today'}
          </p>
        </div>
        {!streak.isActiveToday && (
          <button type="button" onClick={handleRecordAction} className="pressable min-h-11 bg-foreground px-4 text-sm font-medium text-background">
            Check in
          </button>
        )}
      </div>
      <p className="mt-4 text-sm text-muted-foreground">Best: {streak.longestStreak} days</p>
      <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
        <p className="text-sm text-muted-foreground">
          {streak.freezesAvailable} freeze{streak.freezesAvailable !== 1 ? 's' : ''} available
        </p>
        {hydrated && (
          <button type="button" onClick={handleBuyFreeze} className="text-sm underline">
            Buy freeze ({FREEZE_COST_PTS.toLocaleString()} pts)
          </button>
        )}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        Balance: {hydrated ? balance.toLocaleString() : '—'} pts (stored on this device, not your account)
      </p>
    </section>
  )
}

function ReferralSection() {
  const { toast } = useToast()

  function copyLink() {
    const url = `${typeof window !== 'undefined' ? window.location.origin : ''}/auth/sign-in?ref=stickee-user`
    navigator.clipboard.writeText(url)
    toast('Referral link copied.', 'success')
  }

  return (
    <section className="border border-border bg-card p-5">
      <p className="text-card-title">Invite someone to Stickee</p>
      <button type="button" onClick={copyLink} className="pressable mt-4 inline-flex min-h-11 items-center gap-2 border border-border px-4 text-sm">
        <Share2 className="h-4 w-4" /> Copy invite link
      </button>
    </section>
  )
}

function LoggedInView({ email }: { email: string | null }) {
  const [tab, setTab] = useState<TabId>('activity')
  const { streak } = useStreak()
  const { addPoints } = useWallet()
  const { awardBadge, hasBadge } = useBadges()

  const displayName = email ? email.split('@')[0] : 'Your account'
  const initial = displayName.charAt(0).toUpperCase() || '?'

  useEffect(() => {
    if (streak.isActiveToday && !hasBadge('first-action')) {
      const bonus = awardBadge('first-action')
      if (bonus > 0) addPoints(bonus)
    }
    if (streak.count >= 7 && !hasBadge('streak-7')) {
      const bonus = awardBadge('streak-7')
      if (bonus > 0) addPoints(bonus)
    }
    if (streak.count >= 30 && !hasBadge('streak-30')) {
      const bonus = awardBadge('streak-30')
      if (bonus > 0) addPoints(bonus)
    }
    if (streak.count >= 100 && !hasBadge('streak-100')) {
      const bonus = awardBadge('streak-100')
      if (bonus > 0) addPoints(bonus)
    }
  }, [streak.isActiveToday, streak.count, hasBadge, awardBadge, addPoints])

  return (
    <div className="space-y-6">
      <BadgeToastWatcher />
      <div className="flex items-start gap-4 border-b border-border pb-6">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-border bg-card font-heading text-2xl">
          {initial}
        </div>
        <div className="min-w-0">
          <h1 className="text-page-title truncate">{displayName}</h1>
          {email && <p className="mt-1 truncate text-sm text-muted-foreground">{email}</p>}
          <div className="mt-3 flex flex-col gap-1.5">
            <StreakBadge count={streak.count} isActiveToday={streak.isActiveToday} />
            <BadgeStrip max={6} />
          </div>
        </div>
      </div>
      <p className="text-sm text-muted-foreground">
        Civic score isn&apos;t available yet. This is still being built and verified.
      </p>
      <StreakSection />
      <ReferralSection />
      <UnderlineTabs
        items={[
          { id: 'activity', label: 'Activity' },
          { id: 'predictions', label: 'Predictions' },
          { id: 'issues', label: 'Issues' },
          { id: 'badges', label: 'Badges' },
        ]}
        value={tab}
        onChange={id => setTab(id as TabId)}
      />
      {tab === 'activity' && <ActivityTab />}
      {tab === 'predictions' && <PredictionsTab />}
      {tab === 'issues' && <IssuesTab />}
      {tab === 'badges' && <BadgesTab />}
    </div>
  )
}

export default function ProfilePage() {
  const auth = useAuthStatus()

  return (
    <PageShell width="narrow">
      {!auth.hydrated ? (
        <LoadingState label="Checking your account" />
      ) : auth.authenticated ? (
        <LoggedInView email={auth.email} />
      ) : (
        <>
          <PageHeader
            eyebrow="Account"
            title="Sign in to see your profile"
            summary="Your profile shows activity tied to your real account."
          />
          <div className="mt-8">
            <EmptyState
              variant="signed-out"
              title="Sign in to continue"
              description="Stickee does not show a sample profile for a signed-out visit."
              action={<LinkButton href="/auth/sign-in?next=/profile">Sign in with email</LinkButton>}
            />
          </div>
        </>
      )}
    </PageShell>
  )
}
