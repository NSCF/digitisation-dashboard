# Digitisation Dashboard Instructions

## Overview
This project is a React + Vite dashboard for tracking natural science collection digitisation across the SADC region. It includes a local proxy server for GBIF API access and supports CSV loading, live GBIF scanning, and digitisation status tracking.

## Prerequisites
- Node.js 18 or later
- npm (comes with Node.js)

## Setup
1. Open a terminal in the project folder.
2. Install dependencies:

```bash
npm install
```

## Running the app
The dashboard uses two processes:

1. Start the proxy server:

```bash
node server.js
```

2. In a second terminal, start the Vite development server:

```bash
npm run dev
```

3. Open your browser at:

```text
http://localhost:3000
```

## Commands
- `npm install` — install dependencies
- `node server.js` — start the GBIF proxy server
- `npm run dev` — start the React app

## Notes
- The proxy server avoids browser CORS issues when querying GBIF.
- Keep both terminals open while using the dashboard.
