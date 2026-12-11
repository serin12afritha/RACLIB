<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/91713e5c-055b-4b76-9a13-a1d40016fed2

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. For local development, put `GEMINI_API_KEY` in a local `.env` file (never commit it). For deployment, configure it in the hosting platform's server-side Secrets panel.
3. Read [PUBLIC_REPOSITORY_SETUP.md](PUBLIC_REPOSITORY_SETUP.md) before connecting this public source copy to Firebase.
3. Run the app:
   `npm run dev`
