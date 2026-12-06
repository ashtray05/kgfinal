/* ============================================================
   KITS & GIGGLES — PRODUCT DATA
   Update products, prices, photos and reviews here.
   Photos are stored under images/ by content category. When a
   photo is unavailable, a colourful placeholder is shown instead.
   ============================================================ */
window.KG_DATA = {

  /* ---------- KITS ---------- */
  // tier: "standard" | "premium"
  // colors: [c1, c2] used for the placeholder only
  kits: [
    {
      id: "monochrome", tier: "standard", bestseller: true, name: "Monochrome Theme", price: 28,
      emoji: "🖤", colors: ["#17324A", "#DDE3EA"], accent: "#26384E",
      palette: [["Black", "#1E1E24"], ["Silver", "#C7CBD4"], ["White", "#FFFFFF"]],
      image: "images/kits/monochrome-setup.jpg",
      photos: [{ src: "images/kits/monochrome-setup.jpg", caption: "Monochrome setup" }, { src: "images/kits/monochrome-details.jpg", caption: "Kit details and inclusions" }],
      video: "images/kits/videos/monochrome.mp4",
      short: "Sleek black, white & silver. Always in style.",
      desc: "A clean, modern black-white-silver setup that photographs beautifully. Perfect for milestone birthdays and anyone who loves a classic look.",
      inclusions: ["2 foil fringe curtain backdrop pieces", "Black 'Happy Birthday' foil balloon", "Black, silver and white theme balloons", "Silver heart foil balloons", "Glue dots and set-up guide"]
    },
    {
      id: "mamma-mia", tier: "standard", name: "Mamma Mia Theme", price: 28,
      emoji: "🎶", colors: ["#C7CBD4", "#4EA8DE"], accent: "#2F7FBF",
      palette: [["Silver", "#C7CBD4"], ["Aegean blue", "#4EA8DE"], ["White", "#FFFFFF"]],
      image: "images/kits/mamma-mia-setup.jpg",
      photos: [{ src: "images/kits/mamma-mia-setup.jpg", caption: "Mamma Mia setup" }, { src: "images/kits/mamma-mia-details.jpg", caption: "Kit details and inclusions" }],
      video: "images/kits/videos/mamma-mia.mp4",
      short: "Silver, sea blue & a little disco sparkle.",
      desc: "A music-inspired party palette with cool silver, blue and white. Bring the sing-along energy; we’ll bring the coordinated decorations.",
      inclusions: ["Foil fringe curtain backdrop", "Happy Birthday foil balloon", "Silver, blue and white theme balloons", "Glue dots and set-up guide"]
    },
    {
      id: "roulette", tier: "standard", name: "Roulette Theme", price: 28,
      emoji: "🎰", colors: ["#C1121F", "#111827"], accent: "#B3101C",
      palette: [["Casino red", "#C1121F"], ["Black", "#111827"]],
      image: "images/kits/roulette-setup.jpg",
      photos: [{ src: "images/kits/roulette-setup.jpg", caption: "Roulette setup" }, { src: "images/kits/roulette-details.jpg", caption: "Kit details and inclusions" }],
      video: "images/kits/videos/roulette.mp4",
      short: "Bold red and black, perfect for the poker (or even F1) fan.",
      desc: "No gold in the kit! Remember to get a Champagne Bottle balloon too, to celebrate the win!",
      inclusions: ["Foil fringe curtain backdrop", "'Happy Birthday' foil banner", "Latex balloon set in theme colours", "Glue dots, ribbon & set-up guide"]
    },
    {
      id: "y2k-baddie", tier: "premium", name: "Y2K Baddie Theme", price: 32,
      emoji: "💖", colors: ["#EE3B8B", "#B28DFF"], accent: "#D6247F",
      palette: [["Hot pink", "#EE3B8B"], ["Rose", "#E3A59B"], ["Orchid", "#B28DFF"], ["Chrome", "#C7CBD4"]],
      image: "images/kits/y2k-baddie-setup.jpg",
      photos: [{ src: "images/kits/y2k-baddie-setup.jpg", caption: "Y2K Baddie setup" }, { src: "images/kits/y2k-baddie-details.jpg", caption: "Kit details and inclusions" }],
      video: "images/kits/videos/y2k-baddie.mp4",
      short: "Hot pink, chrome & pure nostalgia.",
      desc: "Glossy pinks, chrome shimmer and heart foils. The most Instagram-ready corner of your party.",
      inclusions: ["Foil fringe curtain backdrop", "'Happy Birthday' foil banner", "Metallic & pastel balloon set", "Heart foil balloons", "Glue dots, ribbon & set-up guide"]
    },
    {
      id: "princess", tier: "premium", bestseller: true, name: "She's a Princess Theme", price: 32,
      emoji: "👑", colors: ["#F8B4D9", "#FFE29A"], accent: "#C9559A",
      palette: [["Blush", "#F8B4D9"], ["Champagne", "#FFE29A"], ["Gold", "#D9B44A"]],
      image: "images/kits/princess-main-edited.jpg",
      photos: [{ src: "images/kits/princess-main-edited.jpg", caption: "Princess setup" }, { src: "images/kits/princess-details.jpg", caption: "Kit details and inclusions" }],
      video: "images/kits/videos/princess.mp4",
      short: "Soft pastels, gold & a touch of royalty.",
      desc: "Dreamy pastels and golden accents for the birthday girl who deserves the crown.",
      inclusions: ["Foil fringe curtain backdrop", "'Happy Birthday' foil banner", "Pastel & metallic balloon set", "Foil accent balloons", "Glue dots, ribbon & set-up guide"]
    },
    {
      id: "under-the-sea", tier: "premium", name: "Under the Sea Theme", price: 32,
      emoji: "🐚", colors: ["#00C2CC", "#7BD3F7"], accent: "#0B8F99",
      palette: [["Lagoon", "#00C2CC"], ["Sky blue", "#7BD3F7"], ["Pearl", "#F4F1F7"]],
      image: "images/kits/under-the-sea-main-edited.jpg",
      photos: [{ src: "images/kits/under-the-sea-main-edited.jpg", caption: "Under the Sea setup" }, { src: "images/kits/under-the-sea-details.jpg", caption: "Kit details and inclusions" }],
      video: "images/kits/videos/under-the-sea.mp4",
      short: "Ocean blues, shells & shimmering waves.",
      desc: "Dive into turquoise, blue and pearly tones for a splashy, magical celebration.",
      inclusions: ["Foil fringe curtain backdrop", "'Happy Birthday' foil banner", "Ocean-toned balloon set", "Foil accent balloons", "Glue dots, ribbon & set-up guide"]
    },
    {
      id: "fancy-nancy", tier: "premium", bestseller: true, name: "Fancy Nancy Theme", price: 32,
      emoji: "🎀", colors: ["#F1428F", "#39B9AC"], accent: "#C9187A",
      palette: [["Pink", "#F7A7CD"], ["Gold", "#D9B44A"], ["Turquoise", "#39B9AC"], ["Blue", "#79B8E8"], ["Hot Pink", "#F1428F"]],
      image: "images/kits/fancy-nancy-main-edited.jpg",
      photos: [{ src: "images/kits/fancy-nancy-main-edited.jpg", caption: "Fancy Nancy setup" }, { src: "images/kits/fancy-nancy-details.jpg", caption: "Kit details and inclusions" }],
      video: "images/kits/videos/fancy-nancy.mp4",
      short: "Lots of colour, even more whimsy~",
      desc: "A little over-the-top because more is always more! #maximalist",
      inclusions: ["Foil fringe curtain backdrop", "Happy Birthday foil balloon", "Themed balloons in metallic green, hot pink, pastel pink, blue, purple and yellow", "Glue dots and set-up guide"]
    }
  ],

  /* ---------- CUSTOM KIT (card on catalogue) ---------- */
  customKit: {
    id: "custom", name: "Custom Kit", price: 30, emoji: "✨",
    colors: ["#EE3B8B", "#00C2CC"],
    image: "images/products/custom-kit-cover.png",
    short: "Exclusive — make your celebration your own.",
    desc: "Choose every balloon colour, foil shape, number and extra, and watch your setup come to life in the live preview."
  },

  /* ---------- ADD-ONS ----------
     choices: optional pick-lists per add-on (swatch = CSS background for the colour dot).
     builder: false = configured in the custom kit options instead. */
  addons: [
    { id: "balloon-pump", name: "Balloon Hand Pump", note: "1 pc · random colour", price: 2.8, emoji: "💨", image: "images/addons/balloon-pump.jpg", builder: true, bestseller: true },
    { id: "number-balloons", name: "32-inch Foil Number Balloon", note: "4 colours available", price: 4, emoji: "🎈", image: "images/addons/number-balloons.jpg", builder: false, bestseller: true, iconTemplate: "images/builder/number-digits/{colour}-{number}.png", choices: [{ id: "colour", label: "Colour", options: [{ id: "gold", name: "Gold", image: "images/builder/number-gold.png" }, { id: "rosegold", name: "Rose Gold", image: "images/builder/number-rose-gold.png", slug: "rose-gold" }, { id: "silver", name: "Silver", image: "images/builder/number-silver.png" }, { id: "black", name: "Black", image: "images/builder/number-black.png" }] }, { id: "number", label: "Number", options: [{ id: "0", name: "0" }, { id: "1", name: "1" }, { id: "2", name: "2" }, { id: "3", name: "3" }, { id: "4", name: "4" }, { id: "5", name: "5" }, { id: "6", name: "6" }, { id: "7", name: "7" }, { id: "8", name: "8" }, { id: "9", name: "9" }] }] },
    { id: "balloon-bundle", name: "15-piece Balloon Bundle", note: "Adds 15 balloons · mix up to 5 colours", price: 2.5, emoji: "🎈", image: "images/addons/balloon-bundle.jpg", builder: true, balloonCount: 15, thumb: "cluster" },
    { id: "foil-background", name: "Foil Background", note: "1 pc · 2 m × 1 m · 7 colours available", price: 2, emoji: "✨", image: "images/addons/foil-background.jpg", builder: false, iconTemplate: "images/addons/options/bg-{colour}.png", choices: [{ id: "colour", label: "Colour", options: [{ id: "silver", name: "Silver", image: "images/addons/options/bg-silver.png" }, { id: "rosegold", name: "Rose Gold", image: "images/addons/options/bg-rosegold.png" }, { id: "blue", name: "Blue", image: "images/addons/options/bg-blue.png" }, { id: "magenta", name: "Magenta", image: "images/addons/options/bg-magenta.png" }, { id: "black", name: "Black", image: "images/addons/options/bg-black.png" }, { id: "gold", name: "Gold", image: "images/addons/options/bg-gold.png" }, { id: "red", name: "Red", image: "images/addons/options/bg-red.png" }] }] },
    { id: "tiara", name: "Tiara or Happy Birthday Headband", note: "We'll confirm which one with you in chat · Leave us a review · T&Cs apply · 1 pc max", price: 0, emoji: "👑", image: "images/addons/review-gifts.jpg", builder: true, freeGroup: "review-gift" },
    { id: "tablecloth", name: "Tablecloth", note: "137 cm × 274 cm · 3 colours available", price: 6, emoji: "🎀", image: "images/addons/tablecloth.jpg", builder: true, bestseller: true, choices: [{ id: "colour", label: "Colour", options: [{ id: "pink", name: "Pink", image: "images/addons/options/tablecloth-pink.jpg" }, { id: "white", name: "White", image: "images/addons/options/tablecloth-white.jpg" }, { id: "iridescent", name: "Iridescent", image: "images/addons/options/tablecloth-iridescent.jpg" }] }] },
    { id: "birthday-candles", name: "Birthday Candles", note: "6 pcs · 3 colours available", price: 1.8, emoji: "🕯️", image: "images/addons/birthday-candles.jpg", builder: true, choices: [{ id: "colour", label: "Colour", options: [{ id: "silver", name: "Silver", image: "images/addons/options/candles-silver.jpg" }, { id: "gold", name: "Gold", image: "images/addons/options/candles-gold.jpg" }, { id: "pastel", name: "Pastel Rainbow", image: "images/addons/options/candles-pastel.jpg" }] }] },
    { id: "pink-ribbon-balloon", name: "Pink Ribbon Balloon", note: "98 cm", price: 10, emoji: "🎀", image: "images/addons/special-ribbon-pair.jpg", builder: true, builderImage: "images/addons/builder-preview/ribbon-balloon-pink.png", previewAssets: [{ image: "images/addons/builder-preview/ribbon-balloon-pink.png", width: 98, height: 76 }], group: "special-foil" },
    { id: "white-ribbon-balloon", name: "White Ribbon Balloon", note: "98 cm", price: 8, wasPrice: 10, emoji: "🎀", image: "images/addons/special-ribbon-pair.jpg", builder: true, builderImage: "images/addons/builder-preview/ribbon-balloon-white.png", previewAssets: [{ image: "images/addons/builder-preview/ribbon-balloon-white.png", width: 94, height: 76 }], group: "special-foil" },
    { id: "champagne-balloon", name: "Champagne Bottle Balloon", note: "70 cm", price: 8, wasPrice: 10, emoji: "🍾", image: "images/addons/special-champagne-bottle.jpg", builder: true, builderImage: "images/addons/builder-preview/champagne-bottle.png", previewAssets: [{ image: "images/addons/builder-preview/champagne-bottle.png", width: 39, height: 102 }], group: "special-foil" },
    { id: "disco-balloons", name: "Disco Ball Balloons", note: "2 pcs · 81 cm & 56 cm", price: 10, emoji: "🪩", image: "images/addons/special-disco-balloons.jpg", builder: true, builderImage: "images/addons/builder-preview/disco-ball-large.png", previewAssets: [{ image: "images/addons/builder-preview/disco-ball-large.png", width: 72, height: 78, offsetX: -11, offsetY: -7 }, { image: "images/addons/builder-preview/disco-ball-small.png", width: 43, height: 47, offsetX: 27, offsetY: 17 }], group: "special-foil" },
    { id: "party-chicken", name: "Party Chicken Balloon", note: "103 cm", price: 10, wasPrice: 12, emoji: "🐔", image: "images/addons/special-party-chicken.png", builder: true, builderImage: "images/addons/special-party-chicken.png", previewAssets: [{ image: "images/addons/special-party-chicken.png", width: 64, height: 118 }], group: "special-foil" },
    { id: "baby-alien", name: "Baby Alien Balloon", note: "90 cm · PVC", price: 10, emoji: "👽", image: "images/addons/special-baby-alien.jpg", builder: true, builderImage: "images/addons/builder-preview/baby-alien.png", previewAssets: [{ image: "images/addons/builder-preview/baby-alien.png", width: 52, height: 136 }], group: "special-foil" },
    { id: "fairy-lights", name: "Fairy Lights", note: "2 m · Warm white or multicolour", price: 1, emoji: "💡", image: "images/addons/fairy-lights.jpg", builder: false, iconTemplate: "images/builder/fairy-{colour}.png", choices: [{ id: "colour", label: "Colour", options: [{ id: "warm", name: "Warm White", slug: "warm-white", image: "images/builder/fairy-warm-white.png" }, { id: "multi", name: "Multicolour", slug: "multicolour", image: "images/builder/fairy-multicolour.png" }] }] },
    { id: "balloon-ribbon", name: "Balloon Ribbon String", note: "10 m · Silver or bronze", price: 1, emoji: "🎗️", image: "images/addons/balloon-ribbon.jpg", builder: true, choices: [{ id: "colour", label: "Colour", options: [{ id: "bronze", name: "Bronze", image: "images/addons/options/ribbon-bronze.jpg" }, { id: "silver", name: "Silver", image: "images/addons/options/ribbon-silver.jpg" }] }] }
  ],

  /* ---------- BUILD YOUR OWN OPTIONS ---------- */
  builder: {
    bundleSize: 5,
    totalBundles: 5,          // 5 bundles x 5 = 25 balloons
    metallic: [
      { id: "m-pink", name: "Pink", color: "#B86998", image: "images/builder/metallic-pink.png" },
      { id: "m-purple", name: "Purple", color: "#8052B8", image: "images/builder/metallic-purple.png" },
      { id: "m-blue", name: "Blue", color: "#4388CD", image: "images/builder/metallic-blue.png" },
      { id: "m-green", name: "Green", color: "#4AA990", image: "images/builder/metallic-green.png" },
      { id: "m-rosegold", name: "Rose Gold", color: "#D3907B", image: "images/builder/metallic-rose-gold.png" },
      { id: "m-silver", name: "Silver", color: "#C2C5CA", image: "images/builder/metallic-silver.png" },
      { id: "m-gold", name: "Gold", color: "#D9B541", image: "images/builder/metallic-gold.png" },
      { id: "m-champagne", name: "Clear Gold", color: "#D3C0A2", image: "images/builder/metallic-champagne.png" }
    ],
    latex: [
      { id: "l-dark-red", name: "Dark Red", color: "#9F2C2F", image: "images/builder/latex-dark-red.png" },
      { id: "l-red", name: "Red", color: "#E96168", image: "images/builder/latex-red.png" },
      { id: "l-hot-pink", name: "Hot Pink", color: "#F1428F", image: "images/builder/latex-hot-pink.png" },
      { id: "l-orange", name: "Orange", color: "#F28B31", image: "images/builder/latex-orange.png" },
      { id: "l-pastel-orange", name: "Pastel Orange", color: "#F7BB88", image: "images/builder/latex-pastel-orange.png" },
      { id: "l-pastel-yellow", name: "Pastel Yellow", color: "#F5DE8B", image: "images/builder/latex-pastel-yellow.png" },
      { id: "l-pastel-pink", name: "Pastel Pink", color: "#F5B7D7", image: "images/builder/latex-pastel-pink.png" },
      { id: "l-pastel-purple", name: "Pastel Purple", color: "#B99AE5", image: "images/builder/latex-pastel-purple.png" },
      { id: "l-pastel-blue", name: "Pastel Blue", color: "#9EC5E8", image: "images/builder/latex-pastel-blue.png" },
      { id: "l-pastel-turquoise", name: "Pastel Turquoise", color: "#9DDED2", image: "images/builder/latex-pastel-turquoise.png" },
      { id: "l-white", name: "White", color: "#F8F8F5", image: "images/builder/latex-white.png" },
      { id: "l-black", name: "Black", color: "#1E1E24", image: "images/builder/latex-black.png" }
    ],
    foilMax: 3,
    foil: [
      { id: "f-red", name: "Red Heart", color: "#E02F3F", shape: "heart", image: "images/builder/foil-red.png" },
      { id: "f-silver", name: "Silver Heart", color: "#C7CBD4", shape: "heart", image: "images/builder/foil-silver.png" },
      { id: "f-magenta", name: "Magenta Heart", color: "#D0338F", shape: "heart", image: "images/builder/foil-magenta.png" },
      { id: "f-pink", name: "Pink Heart", color: "#F59AC1", shape: "heart", image: "images/builder/foil-pink.png" },
      { id: "f-rosegold", name: "Rose Gold Heart", color: "#E3A59B", shape: "heart", image: "images/builder/foil-rose-gold.png" },
      { id: "f-purple", name: "Purple Heart", color: "#8E5BD6", shape: "heart", image: "images/builder/foil-purple.png" },
      { id: "f-blue", name: "Blue Heart", color: "#3C7BE0", shape: "heart", image: "images/builder/foil-blue.png" },
      { id: "f-gold-star", name: "Gold Star", color: "#D9B44A", shape: "star", image: "images/builder/foil-gold-star.png" }
    ],
    hbd: [
      { id: "h-silver", name: "Silver", color: "#C7CBD4", image: "images/builder/hbd-silver.png" },
      { id: "h-gold", name: "Gold", color: "#D9B44A", image: "images/builder/hbd-gold.png" },
      { id: "h-rosegold", name: "Rose Gold", color: "#E3A59B", image: "images/builder/hbd-rose-gold.png" },
      { id: "h-black", name: "Black", color: "#26262E", image: "images/builder/hbd-black.png" },
      { id: "h-white", name: "White", color: "#FFFFFF", image: "images/builder/hbd-white.png" },
      { id: "h-lightpink", name: "Pink", color: "#F7C1D6", image: "images/builder/hbd-pink.png" },
      { id: "h-red", name: "Red", color: "#E02F3F", image: "images/builder/hbd-red.png" },
      { id: "h-blue", name: "Blue", color: "#3C7BE0", image: "images/builder/hbd-blue.png" }
    ],
    numbers: {
      singlePrice: 2.5, pairPrice: 4, sizeLabel: "32-inch foil numbers",
      colors: [
        { id: "n-silver", name: "Silver", color: "#C7CBD4", image: "images/builder/number-silver.png", digitImagePrefix: "images/builder/number-digits/silver-" },
        { id: "n-gold", name: "Gold", color: "#D9B44A", image: "images/builder/number-gold.png", digitImagePrefix: "images/builder/number-digits/gold-" },
        { id: "n-rosegold", name: "Rose Gold", color: "#E3A59B", image: "images/builder/number-rose-gold.png", digitImagePrefix: "images/builder/number-digits/rose-gold-" },
        { id: "n-black", name: "Black", color: "#26262E", image: "images/builder/number-black.png", digitImagePrefix: "images/builder/number-digits/black-" }
      ],
      digits: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]
    },
    background: {
      price: 0, extraPrice: 2, extraMax: 6, name: "Foil Background", note: "2 pcs · 2 m × 1 m each",
      colors: [
        { id: "bg-silver", name: "Silver", color: "#C7CBD4", image: "images/builder/background-silver.png", previewBounds: [101, 53, 198, 301] },
        { id: "bg-rosegold", name: "Rose Gold", color: "#E3A59B", image: "images/builder/background-rosegold.png", previewBounds: [104, 48, 199, 300] },
        { id: "bg-blue", name: "Blue", color: "#72B9D0", image: "images/builder/background-blue.png", previewBounds: [95, 53, 197, 298] },
        { id: "bg-magenta", name: "Magenta", color: "#D0338F", image: "images/builder/background-magenta.png", previewBounds: [97, 53, 201, 303] },
        { id: "bg-black", name: "Black", color: "#26262E", image: "images/builder/background-black.png", previewBounds: [107, 46, 200, 293] },
        { id: "bg-gold", name: "Gold", color: "#D9B44A", image: "images/builder/background-gold.png", previewBounds: [91, 51, 195, 300] },
        { id: "bg-red", name: "Red", color: "#E02F3F", image: "images/builder/background-red.png", previewBounds: [105, 40, 189, 320] }
      ]
    },
    layouts: [
      { id: "grounded", name: "Grounded Balloons", detail: "Balloons clustered and grouped on the floor.", image: "images/custom/grounded-balloons.jpg" },
      { id: "top-arch", name: "Helium-style Balloons", detail: "Balloons on the ceiling. Balloon string is recommended.", image: "images/custom/past-setup-5.jpg" },
      { id: "side-cascade", name: "Side cluster Balloons", detail: "Clustered in 3s and stuck to the wall, with the rest on the floor or ceiling.", image: "images/custom/cute-girly-vibe.jpg" }
    ],
    fairyMax: 1, fairyPrice: 0,
    fairy: [
      { id: "fl-warm", name: "Warm White", colors: ["#FFD66B"], image: "images/addons/fairy-lights.jpg" },
      { id: "fl-multi", name: "Multicolour", colors: ["#FF6FA8", "#6FE3FF", "#FFE36F", "#A58BFF", "#7FFFA8"], image: "images/addons/fairy-lights.jpg" }
    ]
  },

  /* ---------- PAST SETUPS (home + corporate galleries) ---------- */
  gallery: [
    { image: "images/custom/past-setup-5.jpg", caption: "Pink and turquoise whimsy theme", emoji: "🎈", colors: ["#EE3B8B", "#00C2CC"] },
    { image: "images/custom/past-setup-7.jpg", caption: "Poker theme", emoji: "♠️", colors: ["#C1121F", "#111827"] },
    { image: "images/custom/custom-setup-2.jpg", caption: "Iridescent stars theme", emoji: "✨", colors: ["#C7CBD4", "#8E5BD6"] },
    { image: "images/custom/cute-girly-vibe.jpg", caption: "Cute girly vibe~", emoji: "🎀", colors: ["#F8B4D9", "#A9E9DF"] },
    { image: "images/custom/past-setup-4.jpg", caption: "Bold metallic 18th birthday", emoji: "🎉", colors: ["#26262E", "#C7CBD4"] },
    { image: "images/custom/custom-setup-1.jpg", caption: "Hotel room birthday decor", emoji: "🎂", colors: ["#EE3B8B", "#B28DFF"] }
  ],
  corporateGallery: [
    { image: "images/corporate/corporate-event-backdrop.png", caption: "Gold and black event backdrop", emoji: "🏢", colors: ["#1F5075", "#00C2CC"] },
    { image: "images/corporate/corporate-prom-2.jpg", caption: "Prom night with the students", emoji: "✨", colors: ["#EE3B8B", "#1F5075"] },
    { image: "images/corporate/corporate-spark-up.jpg", caption: "Spark Up! event styling", emoji: "🎈", colors: ["#F4C95D", "#EE3B8B"] }
  ],
  popupGallery: [
    { image: "images/popups/popup-1.jpg", caption: "Innopoly pop-up event", emoji: "🎪", colors: ["#F4C95D", "#EE3B8B"] },
    { image: "images/popups/popup-2.jpg", caption: "Meet the team at Innopoly", emoji: "🎈", colors: ["#1F5075", "#00C2CC"] },
    { image: "images/popups/popup-3.jpg", caption: "A closer look at our pop-up", emoji: "✨", colors: ["#EE3B8B", "#1F5075"] }
  ],

  /* ---------- CUSTOMER REVIEWS ---------- */
  reviewGallery: [
    {
      image: "images/reviews/customer-1.jpg",
      alt: "Hotel-room birthday setup with gold lettering, a heart balloon and colourful balloons",
      preview: "Wonderful, thanks! The setup looks beautiful. Thank you for your time and work!",
      fullText: "Wonderful! Thanks! The setup looks beautiful. Thank you for your time and work!",
      author: "A.L."
    },
    {
      image: "images/reviews/customer-2.jpg",
      alt: "Pastel mint and gold birthday setup with a fringe backdrop",
      preview: "Haiii, I love the kit so much! Here's how it looks after setting up!",
      fullText: "Haiii I love the kit so much!!! Here's how it looks like after setting up!!!",
      author: "J"
    },
    {
      image: "images/custom/past-setup-7.jpg",
      alt: "Poker-themed birthday setup with red and black balloons",
      preview: "Had such a great experience with Kits and Giggles! Everything turned out so pretty.",
      fullText: "Had such a great experience with Kits and Giggles!! Everything turned out so pretty and the whole setup was super easy to put together with the help of their tutorials too!\n\nThe seller was also really patient and accommodating throughout the whole process, especially since mine was a custom order and I kept changing some of my choices HAHAHA. They even helped me pick out colours and decorations that would match the theme I sent them, which I really appreciated!!\n\nAnd the best part is that everything was really affordable, which I honestly think is super reasonable considering I got 50 balloons in so many different colours, 3 heart balloons, an 18 balloon, the HBD letter set, tinsel backdrop AND fairy lights!! Definitely worth the price imo!\n\nOverall, my experience with Kits and Giggles has been fantastic. Really happy with how everything turned out and I'll definitely be recommending them to people around me and ordering from them again for future occasions!!",
      author: "N."
    },
    {
      image: "images/reviews/customer-4.jpg",
      alt: "Black, white and silver 40th birthday setup",
      preview: "Thank you for the lovely set up! The birthday boy was very happy!",
      fullText: "Thank you for the lovely set up! The birthday boy was very happy!",
      author: "A."
    },
    {
      image: "images/custom/cute-girly-vibe.jpg",
      alt: "Pink, white and gold birthday setup with a silver backdrop",
      preview: "I love the set up so much!",
      fullText: "I love the set up so much! Thank you for making my vision for my 18th birthday decor come to live!",
      author: "N."
    },
    {
      image: "images/reviews/customer-5.jpg",
      alt: "Pastel balloon arch with rose-gold birthday lettering",
      preview: "I am obsessed with how the colour combination worked together!",
      fullText: "I am obsessed with how the colour combination worked together. Thanks for the advice & patient service! Will order again!",
      author: "E."
    },
    {
      image: "images/custom/past-setup-5.jpg",
      alt: "Pastel birthday setup with rose-gold lettering and bow balloons",
      preview: "Had such a great experience with Kits and Giggles!! 🥹💗 Everything turned out so pretty.",
      fullText: "Had such a great experience with Kits and Giggles!! 🥹💗 Everything turned out so pretty and the whole setup was super easy to put together with the help of their tutorials too!\n\nThe seller was also really patient and accommodating throughout the whole process, especially since mine was a custom order and I kept changing some of my choices HAHAHA 😭 They even helped me pick out colours and decorations that would match the theme I sent them, which I really appreciated!!\n\nAnd the best part is that everything was really affordable, which I honestly think is super reasonable considering I got 50 balloons in so many different colours, 3 heart balloons, an 18 balloon, the HBD letter set, tinsel backdrop AND fairy lights!! Definitely worth the price imo!\n\nOverall, my experience with Kits and Giggles has been fantastic🤍 Really happy with how everything turned out and I'll definitely be recommending them to people around me and ordering from them again for future occasions!! 💕",
      author: "S."
    },
    {
      image: "images/reviews/customer-7.jpg",
      alt: "Dark blue and teal metallic birthday setup",
      preview: "Love how everything turned out, thank you for the tips!",
      fullText: "appreciated that the custom theme allowed me to mix & match different colours. love how everything turned out, thank you for the tips!",
      author: "R."
    },
    {
      image: "images/reviews/customer-30th.jpg",
      alt: "Black, white and silver 30th birthday balloon setup",
      preview: "Had a great experience with Kits and Giggles! The kit made the whole setup process so much easier.",
      fullText: "Had a great experience with Kits and Giggles! She’s very helpful throughout, and the kit made the whole setup process so much easier. Everything was easy to put together, well thought out, and beautifully presented. The overall look came together really nicely without much hassle. Definitely made the whole experience fuss free and worry free. Highly recommend!",
      author: "M."
    }
  ]
};

// Bundle colours reuse the builder's balloon palette (pick up to 5; builder.js keeps its own picker for this add-on)
(function () {
  const D = window.KG_DATA, bundle = D.addons.find(a => a.id === "balloon-bundle");
  bundle.choices = [{ id: "colours", label: "Colours", hint: "pick up to 5", multi: true, max: 5, collapsible: true,
    options: [...D.builder.latex, ...D.builder.metallic].map(o => ({ id: o.id, name: o.name, swatch: o.color, image: o.image })) }];
})();
