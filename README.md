# Study Resource Sharing Platform

The DD folder is now the active application. The legacy root Express/EJS app has been removed so the repository only reflects the current React + Vite codepath.

## What’s Included

- React UI in `DD/src`
- Express + Vite server entry in `DD/server.ts`
- Resource upload, browse, auth, dashboard, and admin flows
- Local JSON storage created at runtime under `DD/data`
- Uploaded files stored at runtime under `DD/uploads`

## Run Locally

1. Open the `DD` folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the app at `http://localhost:3000`.

## Build And Start

```bash
npm run build
npm run start
```

## Notes

- No environment variables are required for the current local setup.
- Runtime folders such as `DD/data`, `DD/uploads`, and `DD/dist` are ignored in git.
- The AI Studio boilerplate files were removed from the repo cleanup because they were not used by the app.