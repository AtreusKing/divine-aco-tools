# Divine ACO Tools

ACO form generator for Divine and Strike Access. Generates copy-paste ready bot fields.

## Deploy to Vercel (5 minutes)

### Step 1 — Upload to GitHub
1. Go to github.com/AtreusKing
2. Click **New repository**
3. Name it `divine-aco-tools`
4. Leave it **Public** (required for free Vercel)
5. Click **Create repository**
6. On the next page click **uploading an existing file**
7. Drag and drop ALL files from this folder into GitHub
8. Click **Commit changes**

### Step 2 — Deploy on Vercel
1. Go to vercel.com
2. Click **Add New Project**
3. Click **Import** next to `divine-aco-tools`
4. Leave all settings as default
5. Click **Deploy**
6. Vercel gives you a URL like `divine-aco-tools.vercel.app`

### Step 3 — Share with your co-admin
Send them the Vercel URL. That's it.

---

## Adding New Drop Types

Open `src/dropTypes.js` and add a new entry to the `DROP_TYPES` object following the same structure. The app picks it up automatically.

---

## Local Development

```bash
npm install
npm run dev
```
