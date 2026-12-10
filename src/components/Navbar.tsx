import { Bell, ChevronDown, Menu, Search } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import type { User } from '@supabase/supabase-js'
import { toast } from 'sonner'
import { supabase } from '../supabaseClient'

const popoverSpring = { type: 'spring', duration: 0.2, bounce: 0.1 } as const
const reducedMotionTransition = { duration: 0.15, ease: 'easeOut' } as const

interface NavbarProps {
  isSidebarOpen: boolean
  searchQuery: string
  onSearchChange: (value: string) => void
  onMenuClick: () => void
}

export function Navbar({ isSidebarOpen, searchQuery, onSearchChange, onMenuClick }: NavbarProps) {
  const [openMenu, setOpenMenu] = useState<'notifications' | 'profile' | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [isAuthReady, setIsAuthReady] = useState(false)
  const [isSigningOut, setIsSigningOut] = useState(false)
  const topbarRef = useRef<HTMLElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const shouldReduceMotion = useReducedMotion() ?? true
  const shortcutModifier = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'Ctrl'
  const popoverTransition = shouldReduceMotion ? reducedMotionTransition : popoverSpring
  const closedScale = shouldReduceMotion ? 1 : 0.95
  const profileName = user?.email?.split('@')[0] ?? 'Account'
  const profileInitials = profileName
    .split(/[\s._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('') || 'A'

  const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
    onSearchChange(event.target.value)
  }

  const handleSignOut = async () => {
    setIsSigningOut(true)
    try {
      const { error } = await supabase.auth.signOut()
      if (error) {
        throw error
      }

      toast.success('You’re signed out.')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to log out. Please try again.')
    } finally {
      setIsSigningOut(false)
    }
  }

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null)
      setIsAuthReady(true)
      if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') {
        setOpenMenu(null)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (topbarRef.current && !event.composedPath().includes(topbarRef.current)) {
        setOpenMenu(null)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchRef.current?.focus()
      }
      if (event.key === 'Escape') {
        setOpenMenu(null)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <header className="topbar" ref={topbarRef}>
      <button
        aria-controls="mobile-navigation"
        aria-expanded={isSidebarOpen}
        aria-label="Open navigation menu"
        className="mobile-menu-button"
        onClick={onMenuClick}
      >
        <Menu size={21} />
      </button>
      <label className="search-box">
        <Search aria-hidden="true" size={18} />
        <input ref={searchRef} aria-label="Search transactions" onChange={handleSearch} placeholder="Search transactions..." type="search" value={searchQuery} />
        <kbd>{shortcutModifier} K</kbd>
      </label>
      <div className="topbar-actions">
        <div className="menu-anchor">
          <button
            aria-expanded={openMenu === 'notifications'}
            aria-haspopup="dialog"
            aria-controls="notifications-popover"
            aria-label="Notifications"
            className="icon-button notification-button"
            onClick={() => setOpenMenu(openMenu === 'notifications' ? null : 'notifications')}
          >
            <Bell size={19} /><span className="notification-dot" />
          </button>
          <AnimatePresence>
            {openMenu === 'notifications' && (
              <motion.div
                animate={{ opacity: 1, scale: 1 }}
                aria-label="Notifications"
                className="popover notification-popover"
                exit={{ opacity: 0, scale: closedScale }}
                id="notifications-popover"
                initial={{ opacity: 0, scale: closedScale }}
                role="dialog"
                transition={popoverTransition}
              >
                <strong>Notifications</strong>
                <p className="popover-message">You’re all caught up. New updates will appear here.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="topbar-divider" />
        {!isAuthReady
          ? <span aria-label="Checking sign-in status" className="auth-action-placeholder" role="status" />
          : user
            ? (
              <div className="menu-anchor">
                <button
                  aria-expanded={openMenu === 'profile'}
                  aria-haspopup="menu"
                  aria-controls="profile-popover"
                  className="profile-button"
                  onClick={() => setOpenMenu(openMenu === 'profile' ? null : 'profile')}
                >
                  <div className="avatar avatar--profile">{profileInitials}</div>
                  <span className="profile-name">{profileName}</span>
                  <ChevronDown size={16} />
                </button>
                <AnimatePresence>
                  {openMenu === 'profile' && (
                    <motion.div
                      animate={{ opacity: 1, scale: 1 }}
                      aria-label="Profile menu"
                      className="popover profile-popover"
                      exit={{ opacity: 0, scale: closedScale }}
                      id="profile-popover"
                      initial={{ opacity: 0, scale: closedScale }}
                      role="menu"
                      transition={popoverTransition}
                    >
                      <strong>{profileName}</strong><span>{user.email ?? 'Signed in'}</span>
                      <button role="menuitem" onClick={() => window.alert('Account settings coming soon.')}>Account settings</button>
                      <button
                        disabled={isSigningOut}
                        role="menuitem"
                        onClick={() => { void handleSignOut() }}
                      >
                        {isSigningOut ? 'Logging out…' : 'Log out'}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
            : <a className="topbar-sign-in" href="/login">Sign In</a>}
      </div>
    </header>
  )
}