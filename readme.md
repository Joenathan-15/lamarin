# Lamarin

## How to run

"Make sure you alredy have node.js installed"

Install the project dependencies:

```sh
npm ci
```

Copy `.env.example` to `.env.local` and set the Supabase URL and publishable key from your project’s **Connect** panel. Do not put a Supabase secret or service-role key in this file; the app runs in a desktop client.

Start the app in development mode:

```sh
npm start
```
