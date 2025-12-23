import Image from 'next/image';
import { borrows } from '@/lib/data';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Clock, CheckCircle } from 'lucide-react';
import { format, parseISO } from 'date-fns';

type BorrowedBook = (typeof borrows.active)[0] | (typeof borrows.history)[0];

function BorrowedBookCard({ book, type }: { book: BorrowedBook; type: 'active' | 'history' }) {
  return (
    <Card>
      <CardContent className="p-4 flex gap-4">
        <div className="w-16 h-24 relative flex-shrink-0">
          <Image
            src={book.coverImage.imageUrl}
            alt={book.title}
            fill
            className="rounded-md object-cover"
            sizes="64px"
            data-ai-hint={book.coverImage.imageHint}
          />
        </div>
        <div className="flex-grow">
          <h3 className="font-semibold leading-tight">{book.title}</h3>
          <p className="text-sm text-muted-foreground">{book.author}</p>
          {type === 'active' && 'dueDate' in book && (
            <div className="flex items-center gap-1 text-sm text-amber-600 mt-2">
              <Clock className="w-4 h-4" />
              <span>Due: {format(parseISO(book.dueDate), 'MMM dd, yyyy')}</span>
            </div>
          )}
          {type === 'history' && 'returnDate' in book && (
             <div className="flex items-center gap-1 text-sm text-green-600 mt-2">
              <CheckCircle className="w-4 h-4" />
              <span>Returned: {format(parseISO(book.returnDate), 'MMM dd, yyyy')}</span>
            </div>
          )}
        </div>
        {type === 'active' && <Button size="sm">Return</Button>}
      </CardContent>
    </Card>
  );
}

export default function BorrowsPage() {
  return (
    <div className="p-4 md:p-6 space-y-6">
       <header>
        <h1 className="text-2xl font-bold font-headline">My Borrows</h1>
        <p className="text-muted-foreground">Manage your borrowed books.</p>
      </header>

      <Tabs defaultValue="active" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>
        <TabsContent value="active" className="space-y-4 pt-4">
          {borrows.active.length > 0 ? (
            borrows.active.map((book) => (
              <BorrowedBookCard key={book.id} book={book} type="active" />
            ))
          ) : (
            <p className="text-center text-muted-foreground py-10">No active borrows.</p>
          )}
        </TabsContent>
        <TabsContent value="history" className="space-y-4 pt-4">
          {borrows.history.length > 0 ? (
            borrows.history.map((book) => (
              <BorrowedBookCard key={book.id} book={book} type="history" />
            ))
          ) : (
            <p className="text-center text-muted-foreground py-10">No borrowing history.</p>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
