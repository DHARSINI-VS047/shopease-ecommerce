# ShopEase – E-Commerce Product Catalog

A responsive React shopping catalog built with Vite, React Router and the Fake Store API.

## Features
- Product catalog loaded from a public API
- Search and category filtering
- Product detail pages with client-side routing
- Shopping cart with quantity controls and persistent local storage
- Responsive layout, loading and error states
- Vercel SPA rewrite configuration

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Open Terminal and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed in the terminal (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository at https://vercel.com/new.
3. Keep Framework Preset as Vite, Build Command as `npm run build`, and Output Directory as `dist`.
4. Deploy. The included `vercel.json` supports direct navigation to nested routes.

## Data source
Products and categories are provided by https://fakestoreapi.com/.
