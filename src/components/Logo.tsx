import { BookHeart } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center justify-center bg-primary h-16 w-16 rounded-full text-primary-foreground">
      <BookHeart className="w-8 h-8" />
    </div>
  );
}
