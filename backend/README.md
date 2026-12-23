# MEDAWARE backend

Zero-dependency Node.js server (Node 18 or newer). No `npm install` needed.
It serves the website **and** a JSON API from the same address.

> All medicine data is SAMPLE/DEMO data, not clinically reviewed. Educational use only.

## Run

```bash
cd medaware/backend
node server.js          # or: npm start
```

Open http://localhost:3000 (the website) and http://localhost:3000/api/health (the API).
Use another port with `PORT=4000 node server.js` (Windows PowerShell: `$env:PORT=4000; node server.js`).

## Folder layout

```
medaware/
├── index.html, styles.css, script.js   (frontend)
├── database/medicines.json             (data the API reads)
└── backend/
    ├── server.js                       (HTTP server, routes, rate limit, security headers)
    └── lib/
        ├── data.js                     (name matching, interaction lookup)
        ├── assistant.js                (rules-based chat, grounded in the dataset)
        └── openfda.js                  (proxy to real FDA label text)
```

## Endpoints

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/health` | Server status |
| GET | `/api/medicines` | List sample medicines |
| GET | `/api/medicines/:name` | Full info by generic or brand name. `404 not_identified` with suggestions if unknown |
| POST | `/api/interactions` | Body: `{"medicines":["warfarin","advil"]}` (2 to 6 names). Returns pairs, severity, effects, precautions |
| POST | `/api/chat` | Body: `{"message":"Can aspirin and ibuprofen interact?"}` (max 500 chars) |
| GET | `/api/openfda/:name` | Real FDA label sections via openFDA. `404 found:false` if not verifiable, `502` if openFDA is unreachable |

### Try it

```bash
curl http://localhost:3000/api/medicines/ibuprofen

curl -X POST http://localhost:3000/api/interactions \
  -H "Content-Type: application/json" \
  -d '{"medicines":["warfarin","ibuprofen"]}'

curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"What are the common side effects of metformin?"}'
```

## How the frontend uses the API

`script.js` (the website) already calls these routes: `/api/medicines` for the name list, `/api/medicines/:name`
for the side-effects page, `/api/interactions` for the checker and `/api/chat` for the assistant.
Open the site through this server (http://localhost:3000), not by double-clicking `index.html`.

Using Live Server (port 5500) instead? Requests to `/api` would go to the wrong place, so just use the Node server.

## Safety and privacy built in

- Unknown medicines return "could not be verified", never a guess.
- Only `index.html`, `styles.css` and `script.js` are public. Backend code and the database files are not served.
- Rate limit (60 requests per minute per IP), 10 KB body limit, input length caps, security headers.
- Request bodies are never logged, because questions about medicines can be personal health information.
- The openFDA route validates names before building the search query.

## Before any real-world use

This is a student demo. A production medication service would need clinically reviewed, licensed data,
authentication, a real database, HTTPS, audit logging and regulatory review.

## Optional: use a real database instead of JSON

`database/medaware.db` (SQLite) has the same data. You can swap `lib/data.js` to query it with
`better-sqlite3` (`npm install better-sqlite3`) without changing the routes.
