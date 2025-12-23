'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookCopy, History, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', label: 'Home', icon: Home },
  { href: '/dashboard/books', label: 'Books', icon: BookCopy },
  { href: '/dashboard/borrows', label: 'Borrows', icon: History },
  { href: '/dashboard/profile', label: 'Profile', icon: User },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md md:absolute md:rounded-b-2xl border-t bg-background/80 backdrop-blur-sm">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link href={item.href} key={item.href} passHref>
              <div
                className={cn(
                  'flex flex-col items-center justify-center gap-1 w-20 transition-colors',
                  isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <item.icon className="w-6 h-6" />
                <span className="text-xs font-medium">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
