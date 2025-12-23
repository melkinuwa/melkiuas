import Link from 'next/link';
import { user, announcements } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Bell, BookCopy, History, User as UserIcon } from 'lucide-react';

const navItems = [
  { href: '/dashboard/books', label: 'Browse Catalog', icon: BookCopy },
  { href: '/dashboard/borrows', label: 'My Borrows', icon: History },
  { href: '/dashboard/profile', label: 'My Profile', icon: UserIcon },
  { href: '/dashboard/notifications', label: 'Notifications', icon: Bell },
];

export default function DashboardPage() {
  const latestAnnouncement = announcements[0];
  const userInitials = user.name.split(' ').map(n => n[0]).join('');

  return (
    <div className="p-4 md:p-6 space-y-6">
      <header className="flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">Welcome back,</p>
          <h1 className="text-2xl font-bold font-headline">{user.name}</h1>
        </div>
        <Link href="/dashboard/profile">
          <Avatar className="h-12 w-12 cursor-pointer">
            <AvatarImage src={user.avatarUrl} alt={user.name} />
            <AvatarFallback>{userInitials}</AvatarFallback>
          </Avatar>
        </Link>
      </header>

      <section>
        <Card className="bg-accent text-accent-foreground">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5" />
              <CardTitle className="text-lg font-headline">Latest Announcement</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <h3 className="font-semibold">{latestAnnouncement.title}</h3>
            <p className="text-sm text-accent-foreground/80 mt-1">{latestAnnouncement.content}</p>
            <Link href="/dashboard/notifications">
              <Button variant="link" className="px-0 mt-2 text-accent-foreground h-auto">
                View all announcements <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      <section>
        <h2 className="text-lg font-semibold font-headline mb-4">Explore</h2>
        <div className="grid grid-cols-2 gap-4">
          {navItems.map((item) => (
            <Link href={item.href} key={item.href} passHref>
              <Card className="h-full flex flex-col items-center justify-center p-4 text-center hover:bg-muted/50 transition-colors">
                <item.icon className="w-8 h-8 mb-2 text-primary" />
                <h3 className="font-semibold text-sm">{item.label}</h3>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
