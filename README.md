# Digital Library App

A simple and elegant library management application built with Next.js, TypeScript, and Tailwind CSS. This app allows users to browse, search, and view details of books in a digital library.

## Features

- 📚 Browse a collection of books with cover placeholders
- 🔍 Search books by title, author, or genre
- 📖 View detailed information about each book
- 📊 Library statistics (total books, available, borrowed)
- 📱 Responsive design for all devices
- ⚡ Fast performance with Next.js 15

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
src/
├── app/
│   ├── book/[id]/
│   │   └── page.tsx          # Individual book details page
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page with book grid
├── data/
│   └── books.ts              # Mock book data and utility functions
└── types/
    └── book.ts               # TypeScript interfaces
```

## Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS** - Utility-first CSS framework
- **React 19** - Latest React features

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

### Deployment Steps

1. Push your code to a Git repository (GitHub, GitLab, etc.)
2. Go to [Vercel](https://vercel.com/new)
3. Import your repository
4. Vercel will automatically detect it's a Next.js project
5. Click "Deploy"

The app will be automatically deployed and you'll get a live URL.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
