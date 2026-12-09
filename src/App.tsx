import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Sidebar } from './components/Sidebar'
import { Analytics } from './pages/Analytics'
import { Dashboard } from './pages/Dashboard'
import { Login } from './pages/Login'
import { Transactions } from './pages/Transactions'
import { Toaster } from 'sonner'
import type { PageName } from './types/dashboard'
import type { DateRange } from './data/mockData'
import './App.css'

function getPageFromPathname(): PageName {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'
  if (pathname === '/analytics') {
    return 'Analytics'
  }
  if (pathname === '/transactions') {
    return 'Transactions'
  }
  return 'Dashboard'
}

function App() {
  const [activePage, setActivePage] = useState<PageName>(getPageFromPathname)
  const [searchQuery, setSearchQuery] = useState('')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isLoginPage, setIsLoginPage] = useState(
    () => window.location.pathname.replace(/\/+$/, '') === '/login',
  )

  const navigateTo = (page: PageName, search = '') => {
    const pathname = page === 'Dashboard' ? '/' : `/${page.toLowerCase()}`
    window.history.pushState(null, '', `${pathname}${search}`)
    setActivePage(page)
    setIsLoginPage(false)
  }

  useEffect(() => {
    const syncPageWithLocation = () => {
      setActivePage(getPageFromPathname())
      setIsLoginPage(window.location.pathname.replace(/\/+$/, '') === '/login')
    }
    window.addEventListener('popstate', syncPageWithLocation)
    return () => window.removeEventListener('popstate', syncPageWithLocation)
  }, [])

  useEffect(() => {
    if (!isSidebarOpen) {
      return
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsSidebarOpen(false)
      }
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [isSidebarOpen])

  const pageContent = () => {
    if (activePage === 'Analytics') {
      return <Analytics />
    }

    if (activePage === 'Transactions') {
      return <Transactions searchQuery={searchQuery} />
    }

    return (
      <Dashboard
        onViewAll={() => navigateTo('Transactions')}
        onViewDetails={(dateRange: DateRange) => {
          const range = dateRange.replaceAll(' ', '-')
          navigateTo('Analytics', `?range=${encodeURIComponent(range)}`)
        }}
        searchQuery={searchQuery}
      />
    )
  }

  if (isLoginPage) {
    return <Login onAuthenticated={() => navigateTo('Dashboard')} />
  }

  return (
    <>
      <Toaster position="top-right" />
      <div className="app-shell">
        <Sidebar
          activePage={activePage}
          isOpen={isSidebarOpen}
          onNavigate={(page) => {
            navigateTo(page)
            setIsSidebarOpen(false)
          }}
        />
        {isSidebarOpen && (
          <button
            aria-label="Close navigation menu"
            className="sidebar-backdrop"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
        <div className="main-column">
          <Navbar
            isSidebarOpen={isSidebarOpen}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onMenuClick={() => setIsSidebarOpen(true)}
          />
          <main className={activePage === 'Dashboard' ? 'page-content page-content--dashboard' : 'page-content'}>
            {pageContent()}
          </main>
        </div>
      </div>
    </>
  )
}

export default App
