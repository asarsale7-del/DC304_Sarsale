# My First Site

## Screenshots

### Project detail

![Portfolio project page with the favorite button](screenshots/project-detail.png)

### Projects search

![Projects page filtering the list by search text](screenshots/projects-search.png)

## Client and Server Components

1. **Which files are Client Components, and why?** `app/projects/project-search.tsx` is a Client Component because it tracks the search text and filters while typing; `app/projects/[slug]/favorite-button.tsx` is one because it toggles favorite state. `app/projects/[slug]/error.tsx` is also a Client Component because Next.js error boundaries need client-side retry behavior.
2. **Why is `/projects` not a Client Component?** The projects page only reads the project data and renders the page structure, so it does not need browser-side state or event handlers. Keeping it on the server avoids sending the whole page as client JavaScript.
3. **How does the list get from the server page to the search box?** The server page imports the projects data and passes it to `ProjectSearch` through its `projects` prop. The search component uses that data to filter the results and render each project link.
