"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/ports", label: "Ports" },
  { href: "/navires", label: "Navires" },
  { href: "/annonces", label: "Annonces" },
];

export function Navigation({ user }: { user: { nom: string; role: string } | null }) {
  const pathname = usePathname();

  return (
    <nav className="bg-slate-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link href="/dashboard" className="text-xl font-bold text-blue-400">
              Port Manager
            </Link>
            {user && (
              <div className="flex space-x-4">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      pathname === item.href
                        ? "bg-slate-700 text-white"
                        : "text-slate-300 hover:bg-slate-700 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-sm text-slate-300">
                  {user.nom} ({user.role})
                </span>
                <form action="/api/auth/logout" method="POST">
                  <button
                    type="submit"
                    className="px-3 py-1 text-sm bg-red-600 hover:bg-red-700 rounded-md transition-colors"
                  >
                    Déconnexion
                  </button>
                </form>
              </>
            ) : (
              <Link
                href="/login"
                className="px-3 py-2 text-sm bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
              >
                Connexion
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
