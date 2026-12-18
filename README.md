# Parva & Galaxy Cattery — Static Website

A ready-to-upload static website showcasing **Henry de Parva Panthera**, **UA*Sweet Beast Galaxy**, their WCF pedigrees, the litter born **29.09.2026**, a dynamic **Google Drive photo gallery**, and a **purchase inquiry contact form**.

## Files Included
- `index.html` — Main website structure
- `styles.css` — Responsive styling and lightbox
- `config.js` — **The only file you need to edit** (Google Drive folder/photo IDs, email, Formspree)
- `script.js` — Loads images directly from Google Drive and handles the contact form

## How to Connect Your Google Drive Pictures

### Step 1: Make your Google Drive folder public
1. Open Google Drive and right-click your cat photos folder → **Share**.
2. Under **General access**, choose **Anyone with the link** → **Viewer**.

### Step 2A: Individual slots (Parents, Pedigrees, Litter) — No API Key Required
1. Right-click each image in Google Drive → **Share** → **Copy link**.
2. Open `config.js` and paste either the full share link or just the file ID into:
   - `heroImage`
   - `parents.henryImage`, `parents.henryPedigree`
   - `parents.galaxyImage`, `parents.galaxyPedigree`
   - `litter[0..2].driveImageId`

### Step 2B: Automatic Folder Gallery (All images in one Drive folder)
1. Copy the Folder ID from the Google Drive URL:
   `https://drive.google.com/drive/folders/YOUR_FOLDER_ID`
2. Paste it into `googleDriveFolderId` in `config.js`.
3. Create a free read-only **Google Drive API key** in Google Cloud Console (enable *Google Drive API* and restrict the key to your website domain / HTTP referrers).
4. Paste the key into `googleDriveApiKey` in `config.js`.

*(Alternatively, skip the API key and just list image IDs inside `galleryDriveIds: ["ID1", "ID2", ...]`.)*

## How to Receive Contact Form Submissions
- **Quickest option:** Put your email in `contactEmail` inside `config.js` (opens the visitor's email app).
- **Direct web submission:** Sign up for a free Formspree form and paste your endpoint URL into `formspreeEndpoint` in `config.js`.

## How to Host the Website
Upload all files inside this folder directly to **Netlify Drop**, **GitHub Pages**, **Vercel**, or any standard web hosting.
