
# Geneva Portal – React + TypeScript

React + Vite + Tailwind prototype for Geneva Finance Direct & Broker/Dealer portals.
Includes Dockerfile for containerized preview.

## Local Dev
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Docker
```bash
docker build -t geneva-portal .
docker run -p 4173:4173 geneva-portal
# open http://localhost:4173
```
