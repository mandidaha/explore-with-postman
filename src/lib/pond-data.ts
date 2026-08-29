export const officialAccounts = [
  {
    platform: "Instagram",
    handle: "@ppnaravit",
    url: "https://www.instagram.com/ppnaravit/",
    blurb: "Pond Naravit's official Instagram account",
    size: "small" as const,
  },
  {
    platform: "X",
    handle: "@ppnaravit",
    url: "https://x.com/ppnaravit",
    blurb: "Pond Naravit's official X (formerly Twitter) account",
    size: "small" as const,
  },
  {
    platform: "TikTok",
    handle: "@ppnaravitt",
    url: "https://www.tiktok.com/@ppnaravitt",
    blurb: "Pond Naravit's official TikTok account",
    size: "small" as const,
  },
  {
    platform: "Spotify",
    handle: "Pond Naravit",
    url: "https://open.spotify.com/search/Pond%20Naravit",
    blurb: "Pond Naravit's official Spotify profile",
    size: "small" as const,
  },
];

export const fanAccounts = [
  {
    name: "Engagement For Pond",
    handle: "@engagement4pond",
    url: "https://x.com/engagement4pond",
    platform: "X",
    badge: "MAIN ACCOUNT",
    blurb:
      "Main fan-support account for Pond Naravit",
  },
  {
    name: "Engagement For Pond — Backup",
    handle: "@updatesofpond",
    url: "https://x.com/updatesofpond",
    platform: "X",
    badge: "BACKUP",
    blurb: "Backup account for engagement4pond",
  },
  {
    name: "Engagement For Pond",
    handle: "@engagement_for_pond",
    url: "https://www.instagram.com/engagement_for_pond/",
    platform: "Instagram",
    badge: "INSTAGRAM",
    blurb: "Instagram space for engagement4pond",
  },
];

export const styleAccounts = [
  {
    platform: "X",
    handle: "@ppond_style",
    url: "https://x.com/ppond_style",
    blurb: "Pond Naravit outfit, styling, fashion, and appearance updates.",
  },
  {
    platform: "Instagram",
    handle: "@pond.style",
    url: "https://www.instagram.com/pond.style/",
    blurb: "Fashion looks, outfit details, styling references, and visual updates.",
  },
];

export const resources = [
  {
    index: "01",
    label: "FAN RESOURCE",
    title: ["ALL INSTAGRAM", "LESSONS"],
    blurb: "Instagram engagement guides, lessons, and useful resources.",
    url: "https://linktr.ee/all_instagram_lessons",
  },
  {
    index: "02",
    label: "ACTIVE TASKS",
    title: ["ONGOING TASKS FOR", "POND NARAVIT"],
    blurb: "Current fan-support tasks and ongoing activities.",
    url: "https://ongoingtasksforpondnaravit.carrd.co/",
  },
  {
    index: "03",
    label: "COMMENT KIT",
    title: ["COMMENTS FOR", "POND IG"],
    blurb: "Instagram comment resources and comment-generation tools.",
    url: "https://linktr.ee/CommentsForPondIG",
  },
  {
    index: "04",
    label: "COMMENT KIT",
    title: ["COMMENTS FOR", "POND MEDIA"],
    blurb: "Instagram comment for Pond's media content.",
    url: "https://pond-media-generator.bolt.host/",
  },
  {
    index: "05",
    label: "COMMENT TASKS",
    title: ["COMMENTS TASKS", "FOR POND"],
    blurb: "Comments Tasks Pond",
    url: "https://linktr.ee/commentsTasksPond",
  },
  {
    index: "06",
    label: "SHARE TASKS",
    title: ["SHARE TASKS", "FOR POND"],
    blurb: "Share Tasks for Pond",
    url: "https://linktr.ee/sharetasksforpondig",
  },
];  

export const generators = [
  {
    title: "Instagram Comment Generators",
    category: "IG / COMMENTS",
    blurb: "Ready-to-post comment sets for Pond's Instagram posts.",
    url: "https://linktr.ee/CommentsForPondIG",
  },
  {
    title: "Instagram Caption Generators",
    category: "IG / CAPTIONS",
    blurb: "Caption lines for fan edits, reposts and campaign days.",
    url: "https://linktr.ee/InstagramCaptionGenerators",
  },
  {
    title: "Media Comment Generators",
    category: "MEDIA / COMMENTS",
    blurb: "Comment sets for Pond's media content.",
    url: "https://pond-media-generator.bolt.host/",
  },
];

export const mediaUpdates = [
  { category: "Instagram Media", title: "Latest Instagram carousel drops", date: "Ongoing", url: "https://x.com/engagement4pond" },
  { category: "X Media", title: "Photo and video posts from X", date: "Ongoing", url: "https://x.com/engagement4pond" },
  { category: "TikTok Media", title: "Short-form clips and trends", date: "Ongoing", url: "https://x.com/engagement4pond" },
  { category: "Fashion Media", title: "Styling features and outfit credits", date: "Ongoing", url: "https://x.com/engagement4pond" },
  { category: "Magazine Features", title: "Editorial spreads and interviews", date: "Archive", url: "https://x.com/engagement4pond" },
  { category: "Brand Campaigns", title: "Campaign visuals and brand posts", date: "Ongoing", url: "https://x.com/engagement4pond" },
];

export const events = [
  {
    id: "rome-d2",
    eventName: "PondPhuwin 2nd Fanmeet in Rome — Round 2 & Round 3",
    date: "2026-08-30",
    location: "Hilton Rome Airport Hotel, Rome, Italy",
    rounds: [
      { round: 2, timeItaly: "09:30", timeThailand: "14:30" },
      { round: 3, timeItaly: "12:15", timeThailand: "17:15" },
    ],
    category: "EVENT" as const,
    keyword: "PONDPHUWIN ROME MOMENT D2",
    hashtag: "#PondPhuwin2ndFMinRome",
    trendingStartItaly: "09:00",
    trendingStartThailand: "14:00",
    sourceUrl: "https://x.com/ppnaravit_home",
    notes: "Please avoid using the designated hashtag before the scheduled trending time.",
  },
];

export const instagramBooms = [
  {
    id: "lrp-boom",
    title: "La Roche-Posay IG BOOM",
    date: "2026-08-31",
    timeThailand: "20:00",
    description: "Inviting everyone to the LRP IG Boom.",
    sourceUrl: "https://x.com/ppnaravit_home",
    status: "upcoming" as const,
  },
];

export const votingCampaigns: Array<any> = [];

export const officialPondCorner = [
  {
    id: "ppnaravit-official",
    name: "𝐏𝐏𝐍𝐀𝐑𝐀𝐕𝐈𝐓_𝐎𝐅𝐅𝐈𝐂𝐈𝐀𝐋",
    description: "Official Pond Naravit fan support account",
    category: "OFFICIAL ACCOUNT",
    xUrl: "https://x.com/ppnaravit_home",
    instagramUrl: "https://www.instagram.com/ppnaravit_home/",
  },
  {
    id: "jasp-er",
    name: "JASP.ER",
    description: "Official JASP.ER music group account",
    category: "MUSIC GROUP",
    xUrl: "https://x.com/JASP_ERofficial",
    instagramUrl: "https://www.instagram.com/jasp.er.official/",
  },
  {
    id: "with-u-gurt",
    name: "WITH U GURT",
    description: "Pond-related community and support account",
    category: "COMMUNITY",
    xUrl: "https://x.com/WithUGurt",
    instagramUrl: "https://www.instagram.com/withu.gurt/",
  },
  {
    id: "apl-passionate",
    name: "APL — A Passionate Life",
    description: "A Passionate Life community",
    category: "COMMUNITY",
    instagramUrl: "https://www.instagram.com/apl.apassionatelife/",
  },
];

export const streamingCampaign = {
  targetViews: 1000000,
  campaignTitle: "𝐒𝐓𝐑𝐄𝐀𝐌 𝐓𝐎 𝟏𝐌 𝐕𝐈𝐄𝐖𝐒",
  campaignSubtitle: "The Missing Sunshine — Official Pilot",
  campaignName: "The Missing Sunshine",
  youtubeUrl: "https://youtu.be/BmNBZWjJW6I",
  youtubeText: "Watch on GMMTV Official YouTube",
  supportMessage: "Let's keep supporting Pond and the team by streaming the official pilot.",
  gmmtvText: "ON GMMTV OFFICIAL",
};

export const TELLONYM_URL = "https://tellonym.me/engagement4pond";
