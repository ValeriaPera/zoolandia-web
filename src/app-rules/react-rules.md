What to use and when

Use the searchParams prop when you need search parameters to load data for the page (e.g. pagination, filtering from a database).
Use useSearchParams when search parameters are used only on the client (e.g. filtering a list already loaded via props).
As a small optimization, you can use new URLSearchParams(window.location.search) in callbacks or event handlers to read search params without triggering re-renders.


https://nextjs.org/docs/app/getting-started/linking-and-navigating

https://nextjs.org/docs/app/getting-started/fetching-data

https://nextjs.org/docs/app/getting-started/error-handling

https://nextjs.org/docs/app/guides/data-security

https://nextjs.org/docs/app/guides/authentication

https://nextjs.org/docs/app/guides/streaming#push-dynamic-access-down

https://nextjs.org/docs/app/guides/client-side-data-fetching/tanstack-query   //usar use() mejor 

https://nextjs.org/docs/app/guides/preventing-flash-before-hydration // esta lo del carrousel , de ponerlo como use client

https://nextjs.org/docs/messages/react-hydration-error

https://nextjs.org/docs/app/api-reference/functions/cookies

https://nextjs.org/docs/app/getting-started/caching

https://nextjs.org/docs/app/guides/instant-navigation

https://nextjs.org/docs/app/guides/forms  // ver la parte de keydown button de form 

https://nextjs.org/docs/app/guides/view-transitions




Shadcn 

https://ui.shadcn.com/docs/theming