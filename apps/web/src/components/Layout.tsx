import {
  CalendarDays,
  LogOut,
  ShieldCheck,
  TicketCheck,
} from 'lucide-react';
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
    {
      to: '/',
      label: 'Upcoming Events',
      shortLabel: 'Events',
      icon: CalendarDays,
      end: true,
    },
    {
      to: '/bookings',
      label: 'My Bookings',
      shortLabel: 'Bookings',
      icon: TicketCheck,
      end: false,
    },
    ...(user?.role === 'ADMIN'
      ? [
          {
            to: '/admin',
            label: 'Admin Studio',
            shortLabel: 'Admin',
            icon: ShieldCheck,
            end: false,
          },
        ]
      : []),
  ];

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#111111]">
      <header className="sticky top-0 z-40 border-b border-[#E5E2D9] bg-[#F7F6F2]/90 backdrop-blur-md">
        <div className="mx-auto flex h-15 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-8">
            <NavLink
              to="/"
              className="rounded font-editorial text-lg font-semibold tracking-[-0.03em] text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
            >
              StagePass
            </NavLink>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-1 md:flex"
            >
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      cn(
                        'inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors duration-150',
                        isActive
                          ? 'bg-[#111111] text-white'
                          : 'text-[#57554F] hover:bg-[#EFEDE7] hover:text-[#111111]'
                      )
                    }
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {user && (
              <div className="hidden items-center gap-2 sm:flex">
                <span className="text-sm font-medium text-[#111111]">
                  {user.name}
                </span>
                {user.role === 'ADMIN' && <Badge variant="accent">Admin</Badge>}
              </div>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              aria-label="Sign out"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign out</span>
            </Button>
          </div>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="grid border-t border-[#E5E2D9] bg-white px-3 py-1.5 md:hidden"
          style={{
            gridTemplateColumns: `repeat(${navItems.length}, minmax(0, 1fr))`,
          }}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'inline-flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium transition-colors',
                    isActive
                      ? 'bg-[#111111] text-white'
                      : 'text-[#57554F] hover:bg-[#EFEDE7] hover:text-[#111111]'
                  )
                }
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{item.shortLabel}</span>
              </NavLink>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        {children}
      </main>
    </div>
  );
}
