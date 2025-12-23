import { announcements } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Bell } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export default function NotificationsPage() {
  return (
    <div className="p-4 md:p-6 space-y-6">
      <header>
        <h1 className="text-2xl font-bold font-headline">Notifications</h1>
        <p className="text-muted-foreground">Stay up-to-date with library news.</p>
      </header>

      <div className="space-y-4">
        {announcements.map((announcement) => (
          <Card key={announcement.id}>
            <CardHeader>
              <div className="flex items-center gap-3">
                 <div className="bg-primary/10 p-2 rounded-full">
                   <Bell className="w-5 h-5 text-primary" />
                 </div>
                 <div className="flex-1">
                    <CardTitle className="text-base">{announcement.title}</CardTitle>
                    <CardDescription>{format(parseISO(announcement.date), 'MMMM dd, yyyy')}</CardDescription>
                 </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{announcement.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
