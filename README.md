# Portfolio: micro-frontend cloud console

A personal project with fictional data.

![CI](https://github.com/YOUR-USERNAME/portfolio/actions/workflows/ci.yml/badge.svg)

## Structure

| Folder           | Contents                                            |
| ---------------- | --------------------------------------------------- |
| `apps/shell`     | Host: layout, routing, theme, language switch       |
| `apps/vms`       | Remote: virtual machine console (Module Federation) |
| `packages/i18n`  | English and Japanese dictionaries, loaded lazily    |
| `packages/mocks` | MSW handlers used by the hosted demo and Jest       |
| `backend`        | FastAPI service for MySQL (SQLite in tests)         |

The hosted site answers API calls with Mock Service Worker. The FastAPI service implements the same contract and is run locally.

## Run

    npm ci
    npm start            # http://localhost:3000
    npm test
    npm run build && npm run e2e

## Run with the real API and MySQL

    docker compose up -d
    cd backend && pip install -r requirements.txt
    DATABASE_URL="mysql+pymysql://root:local-dev-only@127.0.0.1:3306/console" uvicorn app.main:app --reload
    # in a second terminal, from the project root
    API_URL=http://localhost:8000 npm start

## Deploy to GitHub Pages

1. Create an empty public repository named `portfolio`.
2. In the repository: Settings, Pages, Source: **GitHub Actions**.
3. From this folder:

        git init -b main
        git add .
        git commit -m "Portfolio with micro-frontend demo"
        git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
        git push -u origin main

4. Watch the Actions tab. The site appears at `https://YOUR-USERNAME.github.io/portfolio/`.
