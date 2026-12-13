# AmaZun

The storefront is public. The admin console is available at `/admin`, requires a confirmed Netlify Identity account, and is not linked from the storefront.

After publishing, open `/admin` and choose **First-time setup**. Enter the authorized owner email, choose a password, and confirm the email from your inbox. Use **Forgot password?** from the same page to recover access.

An administrator can add or replace a cover photo (JPEG, PNG or WebP) and a product video (MP4 or WebM) on a listing. Each upload can be up to 4 MB; larger videos can use a direct HTTPS MP4 or WebM link. Customers see the cover on the product card and can play the video in the product detail view.

Published products and their media are shared across browsers through Netlify Database and Netlify Blobs. The cart, demo checkout, local demo orders, and ledger remain browser-local. Listings created in the old browser-only catalog are not automatically imported.
