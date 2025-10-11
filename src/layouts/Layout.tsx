import { Link, NavLink, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="min-h-[100dvh] grid grid-rows-[auto_1fr_auto]">
      <header className="border-b border-border p-4">
        <nav className="flex items-center justify-between gap-4">
          <Link to="/" className="font-bold">Timer</Link>
          <div className="flex gap-3">
            <NavLink
              to="/"
              end
              className={({ isActive }) => isActive ? 'underline' : 'no-underline'}
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) => isActive ? 'underline' : 'no-underline'}
            >
              About
            </NavLink>
          </div>
        </nav>
      </header>
      <main className="p-4">
        <Outlet />
      </main>
      <footer className="border-t border-border p-4 text-sm text-muted-foreground">
        © {new Date().getFullYear()} Timer
      </footer>
    </div>
  )
}


