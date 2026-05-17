import { Link } from 'react-router-dom';

function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <header className="border-b border-white/5 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-400/40">
              <span className="text-lg font-bold">DS</span>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Departmental Store</p>
              <p className="text-sm font-semibold text-slate-100">Management System</p>
            </div>
          </div>
          <nav className="flex items-center gap-3 text-sm font-medium">
            <Link
              to="/login"
              className="rounded-xl border border-white/10 px-4 py-2 text-slate-100 hover:border-sky-400 hover:text-sky-100 transition-colors"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 hover:bg-emerald-400 transition-colors"
            >
              Sign Up
            </Link>
          </nav>
        </div>
      </header>

      <main className="w-full pb-12 pt-10 space-y-20">
        {/* Hero section */}
        <section className="grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-center">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-300">
              Retail operations · Simplified
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              Run your departmental store
              <span className="block bg-gradient-to-r from-emerald-300 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
                from a single smart dashboard.
              </span>
            </h1>
            <p className="max-w-xl text-sm sm:text-base text-slate-300">
              The Departmental Store Management System brings together products, inventory, suppliers,
              point-of-sale, and real-time reports so Admins and Staff can work faster with fewer mistakes.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/register"
                className="rounded-2xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 hover:bg-emerald-400 transition-transform duration-150 hover:-translate-y-0.5"
              >
                Get started as Admin
              </Link>
              <Link
                to="/login"
                className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 hover:border-sky-400 hover:text-sky-100 transition-colors"
              >
                Staff login
              </Link>
              <p className="text-xs text-slate-400">
                No credit card required · Designed for final year projects & real stores
              </p>
            </div>
          </div>

          {/* Hero illustration */}
          <div className="relative">
            <div className="absolute inset-0 -translate-x-6 -translate-y-4 rounded-3xl bg-emerald-500/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950/80 shadow-2xl">
              <div className="border-b border-white/10 bg-slate-900/80 px-4 py-2 flex items-center gap-1 text-[10px] text-slate-400">
                <span className="h-2 w-2 rounded-full bg-rose-500" />
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="ml-2 truncate">Live overview · Today</span>
              </div>
              <div className="grid gap-4 p-5 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
                <div className="space-y-3 text-xs">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">
                    Store snapshot
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-2xl bg-slate-900/70 px-3 py-3 ring-1 ring-white/5">
                      <p className="text-[10px] text-slate-400">Today&apos;s sales</p>
                      <p className="mt-1 text-lg font-semibold text-emerald-300">$100</p>
                      <p className="text-[10px] text-emerald-200/80">+18% vs yesterday</p>
                    </div>
                    <div className="rounded-2xl bg-slate-900/70 px-3 py-3 ring-1 ring-white/5">
                      <p className="text-[10px] text-slate-400">Low-stock</p>
                      <p className="mt-1 text-lg font-semibold text-amber-300">7</p>
                      <p className="text-[10px] text-amber-200/80">Needs restock</p>
                    </div>
                    <div className="rounded-2xl bg-slate-900/70 px-3 py-3 ring-1 ring-white/5">
                      <p className="text-[10px] text-slate-400">Active staff</p>
                      <p className="mt-1 text-lg font-semibold text-sky-300">3</p>
                      <p className="text-[10px] text-sky-200/80">Online now</p>
                    </div>
                  </div>
                  <div className="mt-2 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-semibold text-emerald-100">Smart alerts</p>
                      <p className="text-[10px] text-emerald-100/80">System highlights products below threshold automatically.</p>
                    </div>
                    <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-[10px] font-semibold text-emerald-100">
                      Inventory AI
                    </span>
                  </div>
                </div>
                <div className="space-y-3 text-xs">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">
                    Roles in action
                  </p>
                  <div className="space-y-2 rounded-2xl bg-slate-900/70 p-3 ring-1 ring-white/5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="h-6 w-6 rounded-full bg-emerald-500/20 text-[11px] font-semibold text-emerald-200 flex items-center justify-center">
                          A
                        </span>
                        <div>
                          <p className="text-[11px] font-semibold text-slate-100">Admin</p>
                          <p className="text-[10px] text-slate-400">Creates products & manages suppliers</p>
                        </div>
                      </div>
                      <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] text-emerald-200 ring-1 ring-emerald-400/50">
                        Full access
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="h-6 w-6 rounded-full bg-sky-500/20 text-[11px] font-semibold text-sky-200 flex items-center justify-center">
                          S
                        </span>
                        <div>
                          <p className="text-[11px] font-semibold text-slate-100">Staff</p>
                          <p className="text-[10px] text-slate-400">Handles billing & stock updates</p>
                        </div>
                      </div>
                      <span className="rounded-full bg-sky-500/10 px-2.5 py-1 text-[10px] text-sky-200 ring-1 ring-sky-400/50">
                        POS & inventory
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features section */}
        <section className="space-y-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                Why teams use DSMS
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-white">All your store operations in one place.</h2>
            </div>
            <p className="max-w-md text-sm text-slate-300">
                {/* Replace spreadsheets and manual logs with a connected system for Admins and Staff. Every
                sale, stock move, and supplier update stays in sync. */}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-emerald-500/5">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-300">Admin dashboard</p>
              <h3 className="mt-2 text-lg font-semibold text-white">Control panel for decision-makers</h3>
              <p className="mt-2 text-sm text-slate-300">
                Manage users, products, prices, suppliers, and critical thresholds from a secure web
                dashboard.
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                <li>• Create and edit products in seconds</li>
                <li>• Configure low-stock alerts per category</li>
                <li>• Approve staff-level changes</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-sky-500/5">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">Staff workspace</p>
              <h3 className="mt-2 text-lg font-semibold text-white">Fast billing & inventory updates</h3>
              <p className="mt-2 text-sm text-slate-300">
                Staff can quickly search products, add them to cart, process sales, and adjust stock with
                proper permissions.
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                <li>• Cart & checkout optimized for counter use</li>
                <li>• Role-based buttons and actions</li>
                <li>• Clear feedback for errors and successes</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-amber-500/5">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-300">Inventory & reports</p>
              <h3 className="mt-2 text-lg font-semibold text-white">Know what&apos;s selling, what&apos;s missing</h3>
              <p className="mt-2 text-sm text-slate-300">
                Visual dashboards show daily sales, top-selling products, and low-stock items so you can
                restock on time.
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                <li>• Daily revenue and order count</li>
                <li>• Top 5 products by quantity & revenue</li>
                <li>• Export key metrics as CSV</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Stats / Testimonials section */}
        <section className="grid gap-8 rounded-3xl border border-white/10 bg-slate-950/70 px-6 py-7 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Trusted workflow</p>
            <h2 className="text-xl font-semibold text-white">Built for academic demos and real counters.</h2>
            <p className="text-sm text-slate-300">
              This platform was designed for final-year projects where you need to demonstrate security,
              role-based access, and real-world flows like purchasing, sales, and inventory checks.
            </p>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-2xl font-semibold text-emerald-300">4</p>
                <p className="text-[11px] text-slate-400">Core modules wired together (auth, inventory, sales, suppliers)</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-sky-300">2</p>
                <p className="text-[11px] text-slate-400">User roles with protected routes (Admin, Staff)</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-amber-300">24/7</p>
                <p className="text-[11px] text-slate-400">Store visibility with live reports & alerts</p>
              </div>
            </div>
          </div>
          <div className="space-y-4 rounded-2xl bg-slate-900/70 p-5 ring-1 ring-white/10">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">What a store owner might say</p>
            <p className="text-sm italic text-slate-200">
              &quot;Before this system, our stock was tracked on paper and in someone&apos;s head. Now Admin sees
              every sale and low-stock alert in one place, and Staff only sees what they need at the
              counter.&quot;
            </p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-white">Placeholder Store Owner</p>
                <p className="text-[11px] text-slate-400">Departmental Store · Demo Testimonial</p>
              </div>
              <div className="rounded-full bg-emerald-500/15 px-3 py-1 text-[10px] font-semibold text-emerald-200">
                Role-based & secure
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 bg-slate-950/90">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Departmental Store Management System. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#" className="hover:text-sky-300">Contact</a>
            <a href="#" className="hover:text-sky-300">Privacy</a>
            <a href="#" className="hover:text-sky-300">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
