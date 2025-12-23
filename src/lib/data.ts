import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string): ImagePlaceholder => 
  PlaceHolderImages.find(img => img.id === id) || PlaceHolderImages[0];

export const user = {
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  memberId: 'VL123456',
  accountStatus: 'Active',
  avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
};

export const books = [
  {
    id: '1',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    category: 'Fantasy',
    availability: true,
    coverImage: getImage('book-cover-1'),
    description: 'Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived. To see how things would be if you had made other choices... Would you have done anything different, if you had the chance to undo your regrets?',
  },
  {
    id: '2',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    category: 'Classic',
    availability: false,
    coverImage: getImage('book-cover-2'),
    description: 'The unforgettable novel of a childhood in a sleepy Southern town and the crisis of conscience that rocked it, To Kill A Mockingbird became both an instant bestseller and a critical success when it was first published in 1960. It went on to win the Pulitzer Prize in 1961 and was later made into an Academy Award-winning film, also a classic.',
  },
  {
    id: '3',
    title: 'Dune',
    author: 'Frank Herbert',
    category: 'Sci-Fi',
    availability: true,
    coverImage: getImage('book-cover-3'),
    description: 'Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world where the only thing of value is the "spice" melange, a drug capable of extending life and enhancing consciousness.',
  },
  {
    id: '4',
    title: '1984',
    author: 'George Orwell',
    category: 'Dystopian',
    availability: true,
    coverImage: getImage('book-cover-4'),
    description: 'Among the seminal texts of the 20th century, Nineteen Eighty-Four is a rare work that grows more haunting as its futuristic purgatory becomes more real. Published in 1949, the book offers political satirist George Orwell\'s nightmare vision of a totalitarian, bureaucratic world and one poor stiff\'s attempt to find individuality.',
  },
  {
    id: '5',
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    category: 'Fantasy',
    availability: false,
    coverImage: getImage('book-cover-5'),
    description: 'In a hole in the ground there lived a hobbit. Not a nasty, dirty, wet hole, filled with the ends of worms and an oozy smell, nor yet a dry, bare, sandy hole with nothing in it to sit down on or to eat: it was a hobbit-hole, and that means comfort.',
  },
  {
    id: '6',
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    category: 'Non-Fiction',
    availability: true,
    coverImage: getImage('book-cover-6'),
    description: '100,000 years ago, at least six human species inhabited the earth. Today there is just one. Us. Homo sapiens. How did our species succeed in the battle for dominance? Why did our foraging ancestors come together to create cities and kingdoms? How did we come to believe in gods, nations and human rights?',
  },
   {
    id: '7',
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    category: 'Thriller',
    availability: true,
    coverImage: getImage('book-cover-7'),
    description: 'Alicia Berenson’s life is seemingly perfect. A famous painter married to an in-demand fashion photographer, she lives in a grand house with big windows overlooking a park in one of London’s most desirable areas. One evening her husband Gabriel returns home late from a fashion shoot, and Alicia shoots him five times in the face, and then never speaks another word.',
  },
  {
    id: '8',
    title: 'Educated: A Memoir',
    author: 'Tara Westover',
    category: 'Biography',
    availability: false,
    coverImage: getImage('book-cover-8'),
    description: 'An unforgettable memoir about a young girl who, kept out of school, leaves her survivalist family and goes on to earn a PhD from Cambridge University.',
  },
];

export const borrows = {
  active: [
    {
      ...books[0],
      borrowDate: '2024-07-15',
      dueDate: '2024-08-05',
    },
    {
      ...books[2],
      borrowDate: '2024-07-20',
      dueDate: '2024-08-10',
    },
  ],
  history: [
    {
      ...books[4],
      borrowDate: '2024-05-01',
      returnDate: '2024-05-22',
    },
    {
      ...books[1],
      borrowDate: '2024-06-10',
      returnDate: '2024-07-01',
    },
  ],
};

export const announcements = [
  {
    id: '1',
    title: 'Summer Reading Challenge!',
    content: "Join our Summer Reading Challenge and win exciting prizes. The more you read, the more you win! Starts August 1st.",
    date: '2024-07-25',
  },
  {
    id: '2',
    title: 'New Library Hours',
    content: 'Starting September 1st, our weekend hours will be extended. We will now be open from 9 AM to 6 PM on Saturdays and Sundays.',
    date: '2024-07-22',
  },
  {
    id: '3',
    title: 'Maintenance Announcement',
    content: 'The library system will be down for maintenance on July 30th from 1 AM to 4 AM. We apologize for any inconvenience.',
    date: '2024-07-20',
  },
];
