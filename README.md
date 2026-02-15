# Smart Bookmark App

Smart Bookmark App is a simple bookmark management application built using Next.js App Router and Supabase.  
It allows users to securely manage their bookmarks using Google OAuth authentication.

---

## Live Application

Live URL: https://YOUR-VERCEL-URL.vercel.app

The application can be tested by logging in with a Google account.

---

## Features

- Google OAuth authentication (no email/password login)
- Add bookmarks with title and URL
- Bookmarks are private to each user
- Real-time bookmark updates without page refresh
- Delete bookmarks created by the logged-in user
- Secure authentication and authorization
- Deployed on Vercel

---

## Tech Stack

- Next.js (App Router)
- Supabase
  - Authentication (Google OAuth)
  - PostgreSQL Database
  - Realtime
  - Row Level Security (RLS)
- Tailwind CSS
- Vercel

---

## Problems Faced and Solutions

### Tailwind CSS styles not applying
Initially, Tailwind styles were not reflecting in the UI.  
This was fixed by correcting the PostCSS configuration and ensuring `globals.css` was properly imported in `layout.tsx`.

---

### Supabase insert and delete permissions failing
Bookmark insert and delete operations were blocked due to missing security rules.  
This was resolved by enabling Row Level Security and adding policies to ensure users can only access their own bookmarks.

---

### Realtime updates not working
Bookmarks were not syncing across multiple tabs.  
This was fixed by enabling Full Replica Identity on the bookmarks table and configuring Supabase Realtime subscriptions.

---

### Login and logout redirect issues
After login or logout, navigation did not behave as expected.  
This was resolved by configuring correct redirect URLs in Supabase Auth settings and handling authentication state in middleware.

