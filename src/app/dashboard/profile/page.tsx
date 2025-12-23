'use client';

import Link from 'next/link';
import { user } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { LogOut, User as UserIcon, Mail, BadgeInfo, Activity } from 'lucide-react';

const InfoRow = ({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: string }) => (
  <div className="flex items-start justify-between py-3">
    <div className="flex items-center gap-4">
      <Icon className="w-5 h-5 text-muted-foreground" />
      <span className="font-medium">{label}</span>
    </div>
    <span className="text-muted-foreground text-right">{value}</span>
  </div>
);

export default function ProfilePage() {
  const userInitials = user.name.split(' ').map(n => n[0]).join('');

  return (
    <div className="p-4 md:p-6 space-y-6">
      <header className="flex flex-col items-center text-center space-y-4">
        <Avatar className="h-24 w-24 border-2 border-primary">
          <AvatarImage src={user.avatarUrl} alt={user.name} />
          <AvatarFallback className="text-3xl">{userInitials}</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-2xl font-bold font-headline">{user.name}</h1>
          <p className="text-muted-foreground">{user.email}</p>
        </div>
      </header>

      <Card>
        <CardContent className="p-4">
          <InfoRow icon={UserIcon} label="Name" value={user.name} />
          <Separator />
          <InfoRow icon={Mail} label="Email" value={user.email} />
          <Separator />
          <InfoRow icon={BadgeInfo} label="Member ID" value={user.memberId} />
          <Separator />
          <InfoRow icon={Activity} label="Status" value={user.accountStatus} />
        </CardContent>
      </Card>
      
      <Link href="/" passHref>
        <Button variant="destructive" className="w-full">
          <LogOut className="mr-2 h-4 w-4" /> Log Out
        </Button>
      </Link>
    </div>
  );
}
