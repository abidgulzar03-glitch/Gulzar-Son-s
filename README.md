# Gulzar & Son's website

React + Vite front end with a small Express API.

## Run

    npm install
    npm run dev:all

Website: http://localhost:5173
Admin: http://localhost:5173/admin

## Build

    npm run build
    npm start

## Structure

    shared/            code and data used by both website and server
    server/            API, admin data and uploads
    src/styles/        design tokens and base styles
    src/data/          business details, navigation, gallery and services
    src/hooks/         reusable behaviour
    src/Components/ui/ reusable building blocks (button, brand, hero, lightbox, icons)
    src/Components/    page sections and layout
    src/Pages/         one file per route
    src/Admin/         admin dashboard

## Design system

- Colours, fonts, type scale, spacing, radius and shadows live in `src/styles/tokens.css`.
- Phone numbers, email, address, hours and social links live in `src/data/site.js`.
- Breakpoints: 1024, 900, 768, 640 and 480 px.

## Instagram posts and reels

Manual: sign in to the admin, open **Instagram** and paste a post or reel link. Items are ordered newest first.

Automatic: set `INSTAGRAM_TOKEN` to a long-lived access token from Meta's "Instagram API with Instagram Login". The account must be a Business or Creator account. The server then loads the newest posts and reels every 30 minutes and renews the token while it is running.

    INSTAGRAM_TOKEN=your_token npm start

Both options need the Node server. On static-only hosting the website shows the links in `shared/instagram-links.json`.
