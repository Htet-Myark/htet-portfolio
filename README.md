# Kai — Portfolio

A clean, minimal React portfolio site built with Vite.

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
```

Output goes to the `dist/` folder.

## Deploy to Render (Static Site)

1. Push this project to a GitHub repository
2. Go to https://render.com and sign in
3. Click **New → Static Site**
4. Connect your GitHub repo
5. Set the following:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
6. Click **Create Static Site**

Render will auto-deploy every time you push to main. Your site will be live at a `*.onrender.com` URL.

## Customise

Before deploying, update these files:
- `src/components/Contact.jsx` — add your real email, LinkedIn, GitHub links
- `src/components/Certificates.jsx` — update with your actual cert names
- `src/components/Hero.jsx` — update your name/tagline if needed
- `src/components/Projects.jsx` — add/edit project entries
