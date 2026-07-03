# Netflix Clone

A small Netflix-style UI that demonstrates browsing movies and TV shows, viewing trailers, and (optionally) authentication. The project uses The Movie Database (TMDB) API to fetch media data and integrates Firebase for auth/data where applicable.

## Features

- Browse movies and TV shows by category (popular, top rated, trending).
- Play YouTube trailers for selected items.
- Authentication support (Firebase) for protected actions and favorites.
- Responsive UI with reusable components and styled components.

## Tech stack

- React
- TMDB API (The Movie Database)
- Firebase (Auth / Firestore) — optional
- Styled Components / Compound component patterns

## Quick start

Prerequisites: Node.js (16+ recommended) and npm or yarn.

1. Install dependencies

```bash
npm install
```

2. Provide API keys and config

- TMDB API key: set `TMDB_API_KEY` in your environment or update the `request.js` file where the TMDB key is referenced.
- Firebase config: add your Firebase project keys (if using auth/firestore). The original project references `/lib/firebase.prod.js` — replace the placeholder values there or create a `.env` and update the code accordingly.

3. Run the app (development)

```bash
npm start
```

This starts the app locally (typically at http://localhost:3000). Check `package.json` for exact scripts used in this repository.

4. Build for production

```bash
npm run build
```

## Notes about configuration

- Search the repository for `TMDB` or `tmdb` to find where the API key is consumed (commonly `request.js` or a similar helper).
- Search for `firebase` or the `lib/firebase.prod.js` file to see where to place your Firebase config values.
- Demo screenshots included in `/images` are referenced by the app and README.

## Contributing

Improvements and fixes welcome. Open an issue or a PR describing the change.

## License

This project is provided as-is. Check repository metadata for licensing details.

