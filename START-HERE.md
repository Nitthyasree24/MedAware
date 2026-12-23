# MEDAWARE: how to run it and get the website

MEDAWARE has three parts. They are already connected:

```
 Browser (frontend)            Backend (Node.js)               Database
 index.html + styles.css  -->  server.js  -->  lib/data.js -->  database/medicines.json
 + script.js                   serves the site and /api routes   (sample medicine data)
        ^------- calls /api/medicines, /api/interactions, /api/chat -------'
```

> All medicine data is SAMPLE/DEMO data, not clinically reviewed. Educational use only.

## Option A: one file (easiest)

`medaware-all-in-one.js` contains the frontend, the database and the backend together.

1. Install Node.js (the LTS version) from https://nodejs.org. Check it with `node -v` (needs 18 or newer).
2. Unzip `medaware.zip`.
3. Open a terminal in the unzipped `medaware` folder. In VS Code: File > Open Folder, then Terminal > New Terminal.
4. Run:
   ```
   node medaware-all-in-one.js
   ```
5. Open http://localhost:3000 in your browser. That is your website.

Stop the server with Ctrl+C.

## Option B: separate files (for editing)

```
cd backend
node server.js
```
Open http://localhost:3000. Same website, but the code is split into `index.html`, `styles.css`, `script.js`,
`backend/` and `database/medicines.json`. Edit these files, then restart the server.
(`medaware-all-in-one.js` is a snapshot, so it does not pick up edits made to the separate files.)

## Folder contents

```
medaware/
├── medaware-all-in-one.js   everything in one file
├── index.html               frontend: pages and layout
├── styles.css               frontend: design
├── script.js                frontend: behaviour, calls the API
├── backend/
│   ├── server.js            web server and API routes
│   └── lib/                 data.js, assistant.js, openfda.js
└── database/
    ├── medicines.json       sample data (used by the backend)
    ├── medaware.db / .sql   same data as SQLite / SQL
    └── openfda.js           optional helper for real FDA label text
```

## Problems?

| Problem | Fix |
|---|---|
| "node is not recognized" | Install Node.js, then close and reopen the terminal |
| Page says "Can't reach the MEDAWARE server" | Start the server (steps above) and open http://localhost:3000, not the .html file |
| "address already in use" | Another program uses port 3000. Run `PORT=4000 node medaware-all-in-one.js` (PowerShell: `$env:PORT=4000; node medaware-all-in-one.js`) and open http://localhost:4000 |
| Fonts look different | Fonts load from Google Fonts and need internet. The site still works without them |

## Putting it online

The server reads the `PORT` environment variable, so it runs on common Node hosting services (for example Render or Railway).
Upload the folder, set the start command to `node medaware-all-in-one.js`, and use the address they give you.
Check your host's current instructions, since their steps change.
Keep the demo labels. This is a student project and must not be presented as medical advice.
