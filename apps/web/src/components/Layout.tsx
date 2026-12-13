import * as React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';

export function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    toast.success('Signed out');
    navigate('/login', { replace: true });
  }

  const navItems = [
    { to: '/', label: 'Upcoming Events', shortLabel: 'Events', end: true },
    { to: '/bookings', label: 'My Bookings', shortLabel: 'Bookings', end: false },
    ...(user?.role === 'ADMIN'
      ? [
          {
            to: '/admin',
            label: 'Admin Studio',
            shortLabel: 'Admin',
            end: false,
          },
        ]
      : []),
  ];

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'border-b-2 pb-0.5 text-sm font-medium transition-colors duration-150',
      isActive
        ? 'border-[#111111] text-[#111111]'
        : 'border-transparent text-[#6B675D] hover:text-[#111111]'
    );

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#111111]">
      <header className="sticky top-0 z-40 border-b border-[#DDD8CC] bg-[#F7F6F2]/92 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-10">
            <NavLink
              to="/"
              className="rounded font-editorial text-lg font-semibold tracking-[-0.03em] text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              StagePass
            </NavLink>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-6 md:flex"
            >
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={linkClass}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            {user && (
              <div className="hidden items-center gap-2.5 sm:flex">
                <span className="text-sm text-[#3A3830]">{user.name}</span>
                {user.role === 'ADMIN' && <Badge variant="accent">Admin</Badge>}
              </div>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              aria-label="Sign out"
            >
              Sign out
            </Button>
          </div>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="flex items-center gap-6 border-t border-[#DDD8CC] px-4 py-2 md:hidden"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={linkClass}
            >
              {item.shortLabel}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        {children}
      </main>
    </div>
  );
}
