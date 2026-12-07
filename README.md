This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Route behavior

- **Why do we `await params` in Next.js 16?** Route parameters are asynchronous, so `await params` resolves them before we use values such as `slug`.
- **When do `loading.tsx` and `error.tsx` show?** `loading.tsx` appears while a route segment is loading. `error.tsx` appears when an uncaught error happens in that segment or its children.
- **Why must `error.tsx` start with `"use client"`?** It must be a Client Component so Next.js can use it as an interactive error boundary, including its retry button.

## Favorite button

**GitHub link:** [DC304_Sarsale](https://github.com/asarsale7-del/DC304_Sarsale)

- **Which file has `"use client"`, and why does it need it?** `app/projects/[slug]/favorite-button.tsx` has `"use client"` because it uses React state and a click event to toggle the favorite label.
- **Why does your project page not have `"use client"`?** The project page can stay a Server Component because its route data and description do not need browser-side state or event handlers. It imports the button as a Client Component only where interactivity is needed.
- **What did the error say when you removed `"use client"`?** The build said: “You're importing a module that depends on `useState` into a React Server Component module. This API is only available in Client Components. To fix, mark the file (or its parent) with the `"use client"` directive.”
- **If you refresh the page, does the button go back to "Add to favorites"? Why?** Yes; the selected state is held only in React's in-memory `useState`, so a reload initializes it to `false` again.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
