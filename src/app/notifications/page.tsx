'use client'

import Link from 'next/link'
import { useNotifications, type AppNotification } from '@/hooks/useNotifications'
import { useAuthStatus } from '@/hooks/useAuthStatus'
import { PageShell } from '@/components/ui/page-shell'
import { PageHeader } from '@/components/ui/page-header'
import { EmptyState } from '@/components/ui/empty-state'
import { LoadingState } from '@/components/ui/loading-state'
import { LinkButton } from '@/components/LinkButton'

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const m = Math.floor(diff / 60000)
  if (m < 1) return 'just now'
  if (m < 60) return `${m}m ago`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h ago`
  return `${Math.floor(h / 24)}d ago`
}

function NotifRow({
  notif,
  onRead,
}: {
  notif: AppNotification
  onRead: (id: string) => void
}) {
  const inner = (
    <div
      className={`border-b border-border py-4 ${!notif.read ? 'bg-card/40' : ''}`}
      onClick={() => !notif.read && onRead(notif.id)}
    >
      <p className={`text-sm ${notif.read ? 'text-muted-foreground' : 'font-medium text-foreground'}`}>
        {notif.title}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{notif.body}</p>
      <p className="mt-2 text-xs text-muted-foreground">{relativeTime(notif.createdAt)}</p>
    </div>
  )

  if (notif.href) return <Link href={notif.href}>{inner}</Link>
  return inner
}

export default function NotificationsPage() {
  const auth = useAuthStatus()
  const { notifications, unreadCount, hydrated, authenticated, error, markRead, markAllRead, clearAll } = useNotifications()

  if (!auth.hydrated || !hydrated) {
    return (
      <PageShell width="narrow">
        <div data-state="loading">
          <LoadingState label="Checking your account" />
        </div>
      </PageShell>
    )
  }

  if (!auth.authenticated && !authenticated) {
    return (
      <PageShell width="narrow">
        <PageHeader
          eyebrow="Account"
          title="Notifications"
          summary="Sign in to see updates tied to your Stickee account."
        />
        <div className="mt-8">
          <EmptyState
            variant="signed-out"
            title="Sign in to see notifications"
            description="This page stays empty until you sign in. Stickee does not invent activity for a signed-out visit."
            action={<LinkButton href="/auth/sign-in?next=/notifications">Sign in</LinkButton>}
          />
        </div>
      </PageShell>
    )
  }

  return (
    <PageShell width="narrow">
      <PageHeader
        eyebrow="Account"
        title="Notifications"
        summary={`${unreadCount} unread · ${notifications.length} total`}
        actions={
          <div className="flex gap-2">
            {unreadCount > 0 && (
              <button type="button" onClick={markAllRead} className="pressable min-h-11 border border-border px-3 text-sm">
                Mark all read
              </button>
            )}
            {notifications.length > 0 && (
              <button type="button" onClick={clearAll} className="pressable min-h-11 border border-border px-3 text-sm">
                Clear all
              </button>
            )}
          </div>
        }
      />

      <div className="mt-8">
        {error ? (
          <div data-state="error">
            <EmptyState variant="load-error" />
          </div>
        ) : notifications.length === 0 ? (
          <div data-state="empty">
            <EmptyState
              variant="no-data"
              title="No notifications yet"
              description="When Stickee has a real update for your account, it will appear here."
              action={<LinkButton href="/markets" variant="outline">Open Markets</LinkButton>}
            />
          </div>
        ) : (
          <div data-state="populated">
            {notifications.map(notif => (
              <NotifRow key={notif.id} notif={notif} onRead={markRead} />
            ))}
          </div>
        )}
      </div>
    </PageShell>
  )
}
