import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { books } from '@/lib/data';

type Book = (typeof books)[0];

export function BookCard({ book }: { book: Book }) {
  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <CardContent className="p-0">
        <div className="aspect-[3/4] relative">
          <Image
            src={book.coverImage.imageUrl}
            alt={`Cover of ${book.title}`}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 50vw, 33vw"
            data-ai-hint={book.coverImage.imageHint}
          />
        </div>
        <div className="p-3">
          <h3 className="font-semibold text-sm truncate">{book.title}</h3>
          <p className="text-xs text-muted-foreground truncate">{book.author}</p>
          <Badge
            className={cn(
              'text-xs mt-2',
              book.availability ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            )}
            variant="outline"
          >
            {book.availability ? 'Available' : 'Borrowed'}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
