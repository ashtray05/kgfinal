# Kits & Giggles website

Plain HTML + CSS + JavaScript. No build step, no installs.

## Run it in VS Code
1. Open this folder in VS Code (`File > Open Folder`).
2. Install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**.
3. To view on your phone, open the Live Server address (e.g. `http://192.168.x.x:5500`) on the same Wi-Fi.

## Pages
| File | Page |
|---|---|
| `index.html` | Home |
| `catalogue.html` | Catalogue (kits, add-ons, add to cart) |
| `build.html` | Build Your Own Kit (live preview + auto pricing) |
| `corporate.html` | Corporate bookings (gallery + enquiry form) |
| `contact.html` | Contact / About us |

Cart and checkout live in a slide-out drawer on every page.

## What's new in this version
- **Navigation**: cleaner header, a full mobile menu (icons, descriptions, Build + WhatsApp buttons) that closes on tap-outside/Escape, header hides on scroll-down and returns on scroll-up, and a "Build your kit" button on desktop.
- **Brand and product photos**: updated logo, featured kits, add-on photos, and mobile-first photo layouts using supplied assets.
- **Catalogue**: browse popular themes, other kits and the Custom Kit by category. Add-ons show photos, bestseller labels and sale prices.
- **Custom-kit builder**: select up to five repeatable balloon bundles, choose foil-balloon quantities, optional 32-inch number balloons, a solid-colour foil background, fairy lights and other add-ons. Prices update live.
- **Setup and ordering information**: updated booking FAQs, delivery and collection guidance, payment methods, processing times and urgent-order fees.
- **Reviews and team videos**: swipeable carousel includes customer reviews and celebration photos. Review previews stay within half the image; “View more” opens the full message and photo in an accessible dialog. TikTok videos advance when the active clip ends.
- Better phone experience: lighter animations, no sticky hover on touch, larger tap targets, and responsive catalogue and builder layouts.

- **Party effects** (`css/fx.css`, `js/fx.js`): rising balloons you can pop, confetti on add-to-cart, a sparkle cursor trail, scroll-progress ribbon, 3D tilt cards, magnetic buttons and bouncy builder picks. All are skipped for visitors who prefer reduced motion; delete the two `fx` includes from a page to turn them off.

## Things the owners can edit themselves
- `js/config.js`: WhatsApp number, Instagram, TikTok, email, form endpoint, custom kit base price.
- `js/data.js`: kit prices and copy, add-on prices and photos, builder options, gallery captions, and review text/photo pairings.
- `images/`: replace photos (see below).

## Adding photos
Replace the supplied images in the matching folders, keeping the filenames used by `js/data.js`. Kit photos are in `images/kits/`, product-card images in `images/products/`, and add-on photos in `images/addons/`. Home, corporate, team and review images are stored in their corresponding folders under `images/`.

Tip: keep replacement photos around 1000px wide and reasonably compressed for faster loading on mobile data.

## Search visibility
- The canonical and social preview URLs, `robots.txt` and `sitemap.xml` assume the live site is served at `https://kitsandgiggles.sg/` with the listed `.html` paths. Confirm these URLs and the public preview images after deployment, then submit the sitemap in Google Search Console.
- `index.html` includes LocalBusiness, featured Product/Offer and FAQ structured data. Keep it consistent with the visible content, actual contact details and current prices. The initial HTML product summaries in `index.html` and `catalogue.html` must also be updated whenever `js/data.js` changes.
- Google does not guarantee rich results. Product rich results generally require a dedicated page for each product; the current catalogue uses a shared page and URL fragments. FAQ rich results are generally restricted to authoritative government and health sites. Validate deployed markup with Google's Rich Results Test and monitor Search Console.
- The main stylesheet is render-blocking because it contains the site's critical layout. External page scripts are deferred in dependency order; the inline page listeners register before `DOMContentLoaded`. Google Fonts already request `display=swap`. Product and builder thumbnails reserve their displayed box sizes; decorative thumbnails retain empty alt text to avoid repeating adjacent labels.
- Performance and contrast depend on real devices, fonts and deployment. Use Lighthouse/PageSpeed Insights and an accessibility audit against the deployed site; no Core Web Vitals outcome or ranking is guaranteed.

## Order & enquiry notifications
Forms are static, so they need a free inbox service:
1. Sign up at https://formspree.io (or web3forms.com) and create a form.
2. Paste its URL into `formEndpoint` in `js/config.js`.

Orders, corporate enquiries and contact messages are then emailed to the owners. Until this is set, each form opens WhatsApp with the message pre-filled instead. For corporate enquiries sent via WhatsApp, supported phones use the native share sheet to include selected reference photos; otherwise, customers need to attach the photos in the chat themselves. WhatsApp message links cannot attach local files automatically.
(Reference-photo uploads through Formspree may require a paid plan.)

## Payments
No payment is taken on the site. Customers send their order, and the owners confirm details and payment by WhatsApp/email. Online card payment would need a payment provider (e.g. Stripe or HitPay) and a small backend, which is a separate add-on.

## Current product and order details
- Standard kits start at $28, Premium at $32 and the Custom Kit at $30.
- Custom-kit balloon selection is five bundles of five (25 balloons), with repeatable colours and no metallic-bundle cap; up to two foil shape balloons.
- Optional extras include 32-inch numbers ($2.50 for one or $4 for a pair). A seven-colour solid foil background (2 pcs, one colour) and 2 m fairy lights (2 pcs) are free in the custom kit; extra foil backgrounds are $2 per pc as an add-on.
- Delivery is $5 or free for orders over $40. Dakota MRT self-collection is complimentary during available time slots; other pickup locations may incur a fee.
- Standard processing is within three business days of payment. Urgent processing is +$5 with two business days' notice or +$10 for the next business day.
- A Tiara or Happy Birthday Headband is free with a review, subject to the stated terms; choose one per order and confirm the choice in chat.
- Before launch, confirm the product inclusions, review-gift terms, copy, contact details and any location/availability details against the latest business policy.
