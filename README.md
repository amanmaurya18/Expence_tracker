# AuraFinance // Premium Personal Expense Tracker

A premium, highly interactive personal expense tracker designed with a sleek dark obsidian aesthetic, modern typography, glassmorphism UI structures, and pure SVG analytical charts.

It runs entirely in the browser as a Single Page Application (SPA) with zero external compilation or framework dependencies, meaning it is highly responsive, loads instantly, and works completely offline via `localStorage` data mirroring.

---

## Key Features

1. **Dashboard Overview**: Current month indicators for Total Balance, Income inflow, and Expense outflow, accompanied by comparison vectors showing trends against the previous month.
2. **Dynamic Chart Visualizations**:
   - **Interactive Donut Chart**: Hover-enabled category slice breakdowns drawn entirely with responsive SVGs.
   - **Last 6 Months Income vs Expense Chart**: A dual-bar SVG chart illustrating relative performance and balance fluctuations.
3. **Ledger Transactions Management**: Fully paginated transactions ledger with real-time text querying, and filtration options based on transaction types, categories, or date brackets. Include options to add, update, and remove transaction items.
4. **Custom Limit Budgets**: Define monthly ceilings for expense categories. Color-coded progress indicators turn yellow at 70% and red at 90% budget utilization.
5. **Data Portability**: Export your database as clean JSON backups or tabular CSV spreadsheets. Import custom JSON files to instantly restore datasets.
6. **Sleek Custom Toasts**: Fluid alert overlays triggered by events.

---

## Local Development & Testing

Since this project uses vanilla HTML, CSS, and JS, there are no complicated installation steps. You can run it locally in any of the following ways:

### Option 1: Live Server (Recommended)
If you are using VS Code, install the **Live Server** extension, open this project folder, and click **Go Live** in the status bar.

### Option 2: Python HTTP Server
Run this quick command in your terminal inside this folder:
```bash
python -m http.server 8000
```
Then navigate to [http://localhost:8000](http://localhost:8000) in your browser.

### Option 3: Direct Open
Simply double-click the `index.html` file to run it in your browser. *Note: Data persistence will work, but importing files might be restricted by browser security policies when running under the `file://` protocol.*

---

## Vercel Deployment Instructions

AuraFinance is pre-configured with a `vercel.json` file for optimal routing and performance.

### Option A: The Vercel Dashboard (Easiest)
1. Initialize a Git repository in this folder and push it to GitHub/GitLab/Bitbucket.
2. Go to [Vercel](https://vercel.com/) and click **Add New > Project**.
3. Import your repository.
4. Since this is a static site, leave all settings as default (Vercel will detect it automatically) and click **Deploy**.

### Option B: The Vercel CLI
If you have Vercel's CLI installed locally:
1. Open your terminal in this directory.
2. Run the deployment command:
   ```bash
   vercel
   ```
3. Follow the CLI prompts to deploy. Once deployed, run `vercel --prod` to release to production.
