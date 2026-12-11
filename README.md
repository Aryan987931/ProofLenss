# ProofLens — AI Claim Verification & Misinformation Defense

**ProofLens** lets anyone paste a news article, headline, or social media claim, automatically extracts key factual assertions, cross-checks them against trusted online sources, classifies every claim as **Supported**, **Contradicted**, or **Unverified**, explains *why*, and generates a **Shareable Verification Report**.

---

## Go Live on GitHub Pages in 2 Minutes (Zero Coding Required!)

You do **not** need Node.js, npm, build tools, or terminal commands to publish ProofLens. Just upload the files and turn on GitHub Pages:

1. **Create a GitHub account** at [github.com](https://github.com) (if you don't have one) and sign in.
2. Click the **`+`** icon in the top-right corner → **New repository**.
3. Name your repository `prooflens`, keep it **Public**, and click **Create repository**.
4. On the new repository page, click **uploading an existing file**.
5. Drag and drop **all files** from this `prooflens` folder (`index.html`, `styles.css`, `app.js`, `components.js`, `verifier.js`, `favicon.svg`, `.nojekyll`, `README.md`, and optionally the `backend` folder) into the upload box.
6. Scroll down and click **Commit changes**.
7. Open your repository's **Settings** tab → click **Pages** in the left sidebar.
8. Under **Build and deployment → Source**, choose **Deploy from a branch**.
9. Under **Branch**, select **`main`** and **`/ (root)`**, then click **Save**.
10. Wait ~1–2 minutes and refresh the Pages settings page — your live website link (`https://YOUR-USERNAME.github.io/prooflens/`) will appear at the top!

---

## Project Files

- `index.html` — Main entry page (React 18 + mobile viewport + luxury fonts)
- `styles.css` — Obsidian & Champagne-Gold luxury gradients, cursor spotlight buttons, mobile layout, print/PDF styles
- `verifier.js` — Claim extraction, live Wikipedia & Crossref source lookup, evidence scoring, and shareable report encoding
- `components.js` — Modular React UI components (`VerificationDashboard`, `ClaimCard`, `ShareReportModal`, `SettingsModal`, etc.)
- `app.js` — Main React application state and hash-based report sharing
- `favicon.svg` & `.nojekyll` — Crisp site icon and clean GitHub Pages serving
- `backend/` — Optional **FastAPI** backend (`main.py`, `requirements.txt`, `.env.example`) if you later want to host a dedicated Python API server (e.g., on Render or Railway)

---

## Optional: Connecting the FastAPI Backend or a Gemini Key

ProofLens works **immediately out of the box** on GitHub Pages using its Live Browser + Reference Verification Engine.

If you also want to connect your own FastAPI server or Gemini AI key:
1. Click **Engine Settings** in the top navigation bar of your live website.
2. Paste your deployed FastAPI URL (e.g., `https://your-api.onrender.com`) **or** your Gemini API key.
3. Click **Save Settings**.

### Running the FastAPI Backend Locally (Optional for Developers)

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

