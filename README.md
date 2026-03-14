# Stock Dashboard v1.0 (Sentinel-X)

## Architecture
- **Frontend**: Next.js 14 (App Router)
- **Backend Bridge**: Node.js API Route spawning Python subprocesses.
- **Data Source**: Python 3 + `yfinance` (Yahoo Finance).
- **Process Manager**: PM2 (Production Mode).

## Key Files
- `control-center/src/app/page.tsx`: Main UI, P/L logic, and Alert system.
- `control-center/src/app/api/stocks/route.ts`: The bridge to Python.
- `stock_monitor.py`: The data fetcher.

## Management Commands
- Build: `npm run build`
- Restart: `pm2 restart stock-dashboard`
- Logs: `pm2 logs stock-dashboard`

## Deployment
Running on Ubuntu via PM2 on port 3000.
