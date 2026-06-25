# Expense Tracker UI

A React + Vite frontend for managing users, accounts, categories, and transactions in an expense tracker application.

## Overview

This repository contains the UI layer of an expense tracker app built with React and Vite. It provides:

- User authentication and session management
- Transaction listing, creation, and deletion
- Account and category management pages
- Responsive transaction table views
- Popup forms for creating new transactions

## Backend integration

This frontend is designed to work with a separate Expense Tracker backend service. It expects the backend API to run locally on `http://localhost:8085` and to provide endpoints for authentication, transactions, accounts, and categories.

The app uses `src/api/axiosConfig.js` to create `publicApi` and `privateApi` Axios clients against that backend. Authenticated requests automatically add a bearer token from `localStorage`.

If the backend URL or endpoints change, update `src/api/axiosConfig.js` and the page components accordingly.

## Getting started

1. Install dependencies

```bash
npm install
```

2. Start the development server

```bash
npm run dev
```

3. Open the app in your browser at the address shown by Vite.

## Project structure

- `src/`: application source code
- `src/api/axiosConfig.js`: Axios clients and auth interceptors
- `src/components/`: shared UI components and providers
- `src/pages/`: page views for transactions, accounts, categories, login, and user profile
- `public/`: static assets

## Notes

- Do not commit `node_modules/` or build output folders.
- Ensure the backend service is running before using the frontend.
- If the backend runs on a different host or port, update the API base URL in `src/api/axiosConfig.js`.
