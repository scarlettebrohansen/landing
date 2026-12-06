/* ==========================================================================
   config.js – THE ONLY FILE MOST PEOPLE NEED TO EDIT
   --------------------------------------------------------------------------
   Everything on the site (name, bio, images, links, colours, text) is read
   from this object. Edit the values between the quotes, save, refresh.

   Rules of thumb
   • Keep the quotes ( " " ) and commas ( , ) exactly as they are.
   • Image paths are RELATIVE, e.g. "assets/images/gallery/photo.jpg".
     Do NOT start them with a slash ( / ) – that breaks GitHub project sites.
   • Remove an item entirely (or set  enabled: false ) to hide it.
   • Leave a URL as "" to hide a link.
   • Never put passwords, API keys or private/subscriber-only media here –
     this file is public.
   ========================================================================== */

window.SITE_CONFIG = {
  /* ------------------------------------------------------------------ */
  /* 1. SITE / SEO                                                       */
  /* ------------------------------------------------------------------ */
  site: {
    // Used for <title>, social sharing and search engines.
    title: "Scarlette Brohansen | Official Creator Page",
    description:
      "The official home of Scarlette Brohansen – an independent adult content creator. Find official links, free promotional previews and subscription platforms. 18+ only.",
    // The final public address of your site (no trailing slash needed).
    // Also update <link rel="canonical"> in index.html, robots.txt and sitemap.xml.
    url: "https://scarlettebrohansen.github.io/landing/",
    // Social sharing image (1200×630 JPG/PNG recommended). Must be SFW.
    ogImage: "assets/images/promotional/avatar.png",
    language: "en"
  },

  /* ------------------------------------------------------------------ */
  /* 2. THEME                                                            */
  /* ------------------------------------------------------------------ */
  theme: {
    defaultMode: "dark", // "dark", "light" or "system"
    allowToggle: true,   // show the light/dark switch
    accent: "#d4306d",   // main accent colour (buttons, highlights)
    accentAlt: "#e8b86d" // secondary accent (gradients, small details)
  },

  /* ------------------------------------------------------------------ */
  /* 3. CREATOR                                                          */
  /* ------------------------------------------------------------------ */
  creator: {
    name: "Scarlette Brohansen",          // legal / professional name (used in SEO + footer)
    displayName: "Scarlette Brohansen",   // big name shown in the hero
    tagline: "Independent creator. Elegant, playful, entirely on my own terms.",
    // Short intro shown in the hero
    shortBio:
      "Welcome to my official corner of the internet. This page links to every place I really post – nothing else is me.",
    eyebrow: "Official creator page · 18+",
    profileImage: "assets/images/profile/avatar.png",
    profileAlt: "Portrait of Scarlette Brohansen (placeholder image – replace with your own)",
    heroBackground: "assets/images/backgrounds/hero.svg", // "" for a plain background
    // Optional hero background video (muted loop). Leave "" to disable.
    heroVideo: "",
    location: "Somewhere sunny · Worldwide",
    languages: "English",
    // Hero buttons
    primaryCta: { label: "Subscribe & Support", href: "#platforms" },
    secondaryCta: { label: "See free previews", href: "#gallery" }
  },

  /* ------------------------------------------------------------------ */
  /* 4. SECTIONS (title text + on/off switches)                          */
  /* ------------------------------------------------------------------ */
  sections: {
    about:      { enabled: true, nav: "About",      eyebrow: "About me",         title: "Hello, I'm Scarlette" },
    categories: { enabled: true, nav: "Content",    eyebrow: "What I create",    title: "Content Categories" },
    gallery:    { enabled: true, nav: "Previews",   eyebrow: "Free previews",    title: "Promotional Preview Gallery" },
    platforms:  { enabled: true, nav: "Subscribe",  eyebrow: "Official platforms", title: "Where to Find Me" },
    social:     { enabled: true, nav: "Social",     eyebrow: "Stay in touch",    title: "Follow Me Everywhere" },
    contact:    { enabled: true, nav: "Contact",    eyebrow: "Business only",    title: "Work With Me" }
  },

  /* ------------------------------------------------------------------ */
  /* 5. ABOUT                                                            */
  /* ------------------------------------------------------------------ */
  about: {
    // Each string is one paragraph.
    bio: [
      "I'm an independent creator who loves storytelling, good lighting and building a close-knit community. Everything you see on my official platforms is made, produced and published by me.",
      "I'm all about consent, respect and having fun. I read every message I can, I interact with my community, and I keep my work personal rather than mass-produced."
    ],
    // Optional personal introduction (shown as a pull quote). "" to hide.
    intro: "“Confidence is the best outfit – everything else is just styling.”",
    // Brand / personality description. "" to hide.
    personality:
      "Warm, witty and a little mischievous. Expect behind-the-scenes chatter, creative projects and a lot of coffee.",
    interests: ["Photography", "Cosplay", "Fitness", "Travel", "Gaming", "Cooking", "Vintage fashion"],
    // Quick facts. Add / remove rows freely. Remove the whole list to hide it.
    facts: [
      { label: "Based in", value: "Somewhere sunny · Worldwide" },
      { label: "Languages", value: "English" },
      { label: "New content", value: "Once a week" },
      { label: "Replies", value: "Platform DMs, within a few days" }
    ]
  },

  /* ------------------------------------------------------------------ */
  /* 6. CONTENT CATEGORIES (cards)                                       */
  /* ------------------------------------------------------------------ */
  // icon options: lock, film, image, video, sparkles, crown, star, heart, camera
  // galleryCategory: (optional) name of a gallery category – the card then
  //                  offers a "See previews" button that filters the gallery.
  categories: [
    { icon: "lock",     title: "Exclusive Content",   description: "Members-only sets and videos you won't find anywhere else.", galleryCategory: "" },
    { icon: "film",     title: "Behind the Scenes",   description: "The bloopers, the setup and the chaos between takes.",        galleryCategory: "Behind the Scenes" },
    { icon: "image",    title: "Photo Collections",   description: "Carefully lit, themed photo sets released regularly.",        galleryCategory: "Photos" },
    { icon: "video",    title: "Video Collections",   description: "Short films and longer features, shot in high quality.",      galleryCategory: "Videos" },
    { icon: "sparkles", title: "Lifestyle",           description: "Travel, fitness, fashion and everyday glimpses.",             galleryCategory: "Lifestyle" },
    { icon: "crown",    title: "Premium Membership",  description: "Top-tier perks: early access, polls and custom requests.",    galleryCategory: "" },
    { icon: "star",     title: "Special Releases",    description: "Seasonal drops and limited-time collaborations.",             galleryCategory: "" }
  ],

  /* ------------------------------------------------------------------ */
  /* 7. PREVIEW GALLERY                                                  */
  /* ------------------------------------------------------------------ */
  // ONLY put images/videos here that you are happy for the WHOLE internet
  // (including minors who bypass the age notice) to see: promotional,
  // non-explicit material. Never upload subscriber-only files to this repo.
  //
  // type:     "image" (default) or "video"
  // src:      path to the full-size image, or the video file (mp4/webm)
  // thumb:    (optional) smaller image for the grid; defaults to src
  // poster:   (videos only) image shown before the video plays
  // size:     "normal", "tall", "wide" or "big" (grid layout)
  // category: used for the filter buttons
  // alt:      describe the picture for screen-reader users
  gallery: {
    note:
      "These are free, non-explicit promotional previews only. Paid and subscriber-only content is available exclusively on my official platforms.",
    showUnlockTile: false,
    unlockTile: { title: "Want the full collection?", text: "Subscriber-only content lives on my official platforms.", label: "See platforms", href: "#platforms" },
    items: [
      { src: "assets/images/gallery/preview-01.svg", size: "tall",   category: "Photos",            title: "Golden hour – preview",  alt: "Abstract rose and gold placeholder artwork" },
      { src: "assets/images/gallery/preview-02.svg", size: "wide",   category: "Behind the Scenes", title: "Studio setup",           alt: "Abstract violet and pink placeholder artwork" },
      { src: "assets/images/gallery/preview-03.svg", size: "normal", category: "Lifestyle",         title: "Coffee break",           alt: "Abstract crimson and amber placeholder artwork" },
      { type: "video", src: "", poster: "assets/images/gallery/video-poster.svg", size: "wide", category: "Videos", title: "Teaser trailer (add your own video)", alt: "Placeholder poster for a promotional video teaser" },
      { src: "assets/images/promotional/avatar.png", size: "tall",   category: "Photos",            title: "Scarlette set – preview",   alt: "Abstract magenta placeholder artwork" },
      { src: "assets/images/gallery/preview-05.svg", size: "normal", category: "Photos",            title: "Neon evening",           alt: "Abstract deep blue placeholder artwork" },
      { src: "assets/images/gallery/preview-06.svg", size: "wide",   category: "Lifestyle",         title: "On the road",            alt: "Abstract amber and brown placeholder artwork" },
      { src: "assets/images/gallery/preview-07.svg", size: "normal", category: "Behind the Scenes", title: "Lighting test",          alt: "Abstract indigo placeholder artwork" },
      { src: "assets/images/gallery/preview-08.svg", size: "normal", category: "Lifestyle",         title: "Morning routine",        alt: "Abstract emerald and pink placeholder artwork" }
    ]
  },

  /* ------------------------------------------------------------------ */
  /* 8. SUBSCRIPTION / MEMBERSHIP PLATFORMS                              */
  /* ------------------------------------------------------------------ */
  // You do NOT need to use all of these. Delete the ones you don't use,
  // or set enabled: false. Copy a block to add a new platform.
  //
  // url:      your real profile link (https://…). Placeholder links below
  //           use "your-username" – replace them!
  // logo:     (optional) path to a logo image. Leave "" to show a monogram.
  // price:    (optional) e.g. "From $9.99 / month". "" to hide.
  // perks:    (optional) short bullet list.
  // featured: highlights the card.
  platforms: [
    {
      enabled: true, featured: true, name: "OnlyFans", logo: "", monogram: "OF",
      description: "My main home: daily posts, exclusive sets, DMs and custom requests.",
      price: "From $19.99 / month",
      perks: ["Daily updates", "Direct messages", "Custom requests"],
      url: "https://onlyfans.com/your-username", cta: "Visit my OnlyFans"
    },
    {
      enabled: false, featured: false, name: "Fansly", logo: "", monogram: "Fa",
      description: "Tiered memberships with early access and a free-follower tier.",
      price: "Free tier + paid tiers from $7.99",
      perks: ["Tiered access", "Live streams"],
      url: "https://fansly.com/your-username", cta: "Visit my Fansly"
    },
    {
      enabled: false, featured: false, name: "Patreon", logo: "", monogram: "Pa",
      description: "Behind-the-scenes, creative projects and community polls.",
      price: "From $5 / month",
      perks: ["Behind the scenes", "Monthly polls"],
      url: "https://www.patreon.com/your-username", cta: "Support on Patreon"
    },
    {
      enabled: true, featured: false, name: "ManyVids", logo: "", monogram: "MV",
      description: "A store of full-length videos to buy individually – no subscription needed.",
      price: "Pay per video",
      perks: ["Video store", "One-off purchases"],
      url: "https://www.manyvids.com/Profile/1011750707/scarlettebrohansen20/", cta: "Browse my store"
    },
    {
      enabled: false, featured: false, name: "LoyalFans", logo: "", monogram: "LF",
      description: "Another way to subscribe, with my full catalogue and live chats.",
      price: "From $9.99 / month",
      perks: ["Full catalogue"],
      url: "https://www.loyalfans.com/your-username", cta: "Visit my LoyalFans"
    },
    {
      enabled: false, featured: false, name: "My Own Platform", logo: "", monogram: "★",
      description: "Replace this card with any other site: your store, a link hub, a wishlist…",
      price: "",
      perks: [],
      url: "https://example.com/", cta: "Visit"
    }
  ],
  platformsNote:
    "Platform links open third-party websites with their own terms, prices and age requirements. I don't control those sites.",

  /* ------------------------------------------------------------------ */
  /* 9. SOCIAL MEDIA                                                     */
  /* ------------------------------------------------------------------ */
  // id: instagram, x, reddit, tiktok, youtube, telegram – or anything else
  // (anything else shows a generic link icon).
  // Leave url "" or enabled:false to hide.
  socials: [
    { enabled: true, id: "instagram", label: "Instagram", handle: "@Scarlettenoir",   url: "https://www.instagram.com/your-username/" },
    { enabled: true, id: "x",         label: "X",         handle: "@Scarlettenoir",   url: "https://x.com/your-username" },
    { enabled: true, id: "reddit",    label: "Reddit",    handle: "u/Scarlettenoir",  url: "https://www.reddit.com/user/your-username/" },
    { enabled: true, id: "tiktok",    label: "TikTok",    handle: "@Scarlettenoir",   url: "https://www.tiktok.com/@your-username" },
    { enabled: true, id: "youtube",   label: "YouTube",   handle: "Scarlette Brohansen",   url: "https://www.youtube.com/@your-username" },
    { enabled: true, id: "telegram",  label: "Telegram",  handle: "t.me/Scarlettenoir", url: "https://t.me/your-username" }
  ],

  /* ------------------------------------------------------------------ */
  /* 10. CONTACT                                                         */
  /* ------------------------------------------------------------------ */
  // GitHub Pages has no server, so there is deliberately NO contact form
  // that pretends to send messages. Visitors use an email link, or an
  // optional external form (Google Forms, Tally, Formspree, etc.).
  contact: {
    intro:
      "For business enquiries only: brand work, collaborations and press. Fan messages are best sent through my subscription platforms.",
    email: "business@example.com",
    emailLabel: "Business enquiries",
    collab: { enabled: true, label: "Collaborations", email: "collab@example.com", subject: "Collaboration enquiry" },
    management: { enabled: true, label: "Management", name: "Noir Talent Management", email: "management@example.com", phone: "" },
    // Optional external contact form (https://…). "" hides the button.
    formUrl: "",
    formLabel: "Open contact form"
  },

  /* ------------------------------------------------------------------ */
  /* 11. FOOTER + LEGAL                                                  */
  /* ------------------------------------------------------------------ */
  footer: {
    copyrightHolder: "Scarlette Brohansen",
    startYear: 2025,          // first year of publication
    copyrightYear: "auto",    // "auto" = current year, or a fixed text like "2025"
    disclaimer:
      "This website contains links to adult-oriented content and is intended only for adults aged 18 or over. All models and performers featured on official platforms were 18 or older at the time of creation.",
    ageNotice: "18+ · Adults only",
    // Legal pages: provide a URL to use your own page, or leave url "" to
    // show the text below in a pop-up window. Edit the text to suit you
    // (and consider legal advice for your country).
    privacy: {
      label: "Privacy notice",
      url: "",
      title: "Privacy notice",
      text: [
        "This website does not collect, store or sell personal information and has no server, database, contact form, analytics or advertising cookies.",
        "Your browser stores two small items on your own device only: (1) your age-notice confirmation (key “acl:age-confirmed”) so you aren't asked on every visit, and (2) your light/dark theme choice (key “acl:theme”). Nothing is sent to us. You can remove them at any time with the “Show age notice again” link in the footer or by clearing your browser's site data.",
        "Links on this site lead to third-party websites (social networks and subscription platforms) that have their own privacy policies and may collect data. Please read them before signing up.",
        "The site is hosted on GitHub Pages, which may process technical data such as IP addresses in server logs according to the GitHub Privacy Statement."
      ]
    },
    terms: {
      label: "Terms & conditions",
      url: "",
      title: "Terms & conditions",
      text: [
        "You must be at least 18 years old (or the age of majority where you live, if higher) to use this website. If you are under that age, please leave now.",
        "All text, images and videos on this website are the property of the creator and may not be copied, redistributed or used without written permission.",
        "This website only shows promotional, non-explicit material. Paid content is provided solely by third-party platforms under their own terms. The creator is not responsible for the content or policies of external websites.",
        "The age notice on this site is a simple self-declaration. It is not a legally compliant age-verification system."
      ]
    },
    extraLinks: [
      // { label: "Link-in-bio", url: "https://example.com" }
    ]
  },

  /* ------------------------------------------------------------------ */
  /* 12. AGE NOTICE                                                      */
  /* ------------------------------------------------------------------ */
  ageGate: {
    enabled: true,
    title: "Adults only (18+)",
    message:
      "This website is intended for adults aged 18 and older and contains links to adult-oriented content. By entering you confirm that you are at least 18 years old (or the age of majority where you live) and that you are legally allowed to view such material.",
    enterLabel: "I am 18 or older – Enter",
    exitLabel: "I am under 18 – Exit",
    exitUrl: "https://www.google.com/",
    // IMPORTANT honesty note shown inside the pop-up. Don't claim legal compliance!
    legalNote:
      "This is a simple self-declaration notice. It is not a legally compliant age-verification system.",
    storage: "local",   // "local" = remembered between visits, "session" = asked again after the browser closes
    rememberDays: 30    // only used with "local"
  }
};
