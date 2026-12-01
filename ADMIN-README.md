# Admin dashboard

## Run (development)
    npm install
    npm run dev:all        # starts API (port 5000) + website (Vite)

Website:  http://localhost:5173
Admin:    http://localhost:5173/admin   (login: iabidgulzar / iabidgulzar@123 — you can change it on the Dashboard)

## Run (production, one server)
    npm run build
    npm start              # serves website + admin + API on http://localhost:5000

Optional environment variables: PORT, ADMIN_USERNAME, ADMIN_PASSWORD, JWT_SECRET, INSTAGRAM_TOKEN

## What the admin can do
- Dashboard: stats, 7-day message chart, change password
- Messages: contact-form submissions (search, read/unread, reply by email, delete)
- Gallery: upload / re-categorise / delete images shown on the public Gallery page
- Services: add / edit / delete services shown on the Services page
- Instagram: add / remove the posts and reels shown on the home page

Data is stored in server/data/db.json and uploaded images in server/uploads/ — back these up.
If the API is not running, the public site falls back to its built-in content.
