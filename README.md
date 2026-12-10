# Brain Development Coaching

BDC has an Angular site and an Express API backed by MongoDB. Visitors can explore programs, browse articles, and submit inquiries. Staff can publish articles, organize categories, manage administrators, and read inquiries.

## Development

Use Node.js 20.20.x for this Angular workspace. Start MongoDB and set `DBURL` in the API’s root `.env`. The API folder has an `.env.example`; it also reads the existing `config/.env` as a fallback.

In the API folder, run `npm ci` and `npm start`. In this folder, run `npm ci` and `npm start`, then open http://localhost:4200. Angular forwards `/api` to port 3000 through `proxy.conf.json`.

To create the first administrator, set `BDC_ADMIN_NAME` and `BDC_ADMIN_PASSWORD` in the API terminal and run `npm run admin:create` in the API folder. Use a password of at least 12 characters. Remove both environment variables after running the command. Staff sign in at `/#/admin`. Existing administrators can still sign in, and their legacy password is hashed on first successful sign-in.

Cloudinary credentials enable optional article image uploads. Articles can be published without an image.

## Production build

Run `npm run build` here. By default the adjacent Express API serves `dist/salam/browser` if it exists when the API starts. Set `WEB_DIST` to the absolute path of the Angular build if the API and build are deployed in a different layout. The UI uses same-origin `/api`; when hosting on separate services, route that path to Express at your reverse proxy. Configure `TRUST_PROXY_HOPS` to match the actual proxy chain.

Check `/api/health` to verify MongoDB connectivity. Run the existing browser tests with `npm test -- --watch=false --browsers=ChromeHeadless`.

## GitHub Pages

GitHub Pages publishes the `docs/` folder on `master` at https://ziadal3tar.github.io/BDC/. Run `npm run build:pages`, then replace the contents of `docs/` with the files in `dist/pages/browser/` copy `dist/pages/3rdpartylicenses.txt` to `docs/`, and keep an empty `docs/.nojekyll` file.

The Pages build uses the public Vercel API origin in `src/app/api-origin.pages.ts`. For live features, the API deployment must set `WEB_ORIGINS=https://ziadal3tar.github.io` and a valid `DBURL`. Local and Express-hosted builds continue to use same-origin `/api`.
