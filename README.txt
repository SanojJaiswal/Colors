
Colors - Static Deploy (Final)

Contents:
- index.html
- styles.css
- app.js

How to deploy:
1. Vercel (recommended):
   - Create a free account at https://vercel.com
   - From the dashboard choose 'Import Project' -> 'Import Git Repository' or 'Link Git'
   - Create a new repository in GitHub and upload the files (index.html, styles.css, app.js) in the repository root.
   - Vercel will detect a static site; choose 'Deploy' and your site will be live at <your-project>.vercel.app

2. Netlify:
   - Create a free account at https://www.netlify.com
   - Drag & drop the contents of this folder to the Netlify 'Sites' -> 'New site from Git' or use drag-and-drop in 'Deploys' -> 'Drag and drop your site folder' if you have the 'dist' prepared.

Notes:
- Checkout button is intentionally disabled (static demo). To enable payments later, add a backend to create secure orders and integrate Razorpay/Stripe/Paytm with API keys.
- Replace sample product images with your own images for branding/ownership.
