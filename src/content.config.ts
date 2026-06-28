export interface CoupleConfig {
  you: string;
  partner: string;
  partnerNickname?: string;
  signature?: string;
}

export interface DatesConfig {
  together: string;
  wedding: string;
  anniversaryMonthDay: string;
}

export interface Episode {
  id: string;
  tag: string;
  no: string;
  runtime: string;
  title: string;
  date: string;
  synopsis: string;
  sceneKind: "pilot" | "date" | "union" | "antrag" | "wedding" | "year" | string;
}

export interface Milestone {
  date: string;
  title: string;
  text: string;
  prop: "heart" | "coffee" | "ring" | "bow" | "sun" | string;
  emoji?: string;
}

export interface Letter {
  to: string;
  paragraphs: string[];
  typewriter?: boolean;
}

export interface GalleryItem {
  id: string;
  caption: string;
  url?: string; // Fallback for local files
  cloudinaryId?: string;
  driveFileId?: string;
  kind?: "image" | "video";
}

export interface Dream {
  id: string;
  title: string;
  text: string;
  done?: boolean;
  icon?: string;
}

export interface MediaConfig {
  cloudinary: { cloudName: string; baseFolder?: string };
  drive?: { folderId?: string; sheetId?: string; enabled: boolean };
}

export interface MusicConfig {
  enabled: boolean;
  autoplay: boolean;
  url: string;
  volume: number;
}

export interface InteractionConfig {
  jaMoment: { question: string; yes: string; no: string; afterYesTitle: string; afterYesText: string };
  loveMeter?: { enabled: boolean; question: string };
  kissCounter?: { enabled: boolean; milestones: Record<string, string> };
}

export interface ThemeConfig {
  primary: string;
  brown: string;
  cream: string;
  lilac: string;
  ink: string;
}

export interface ContentConfig {
  meta: { siteTitle: string; lang: "de"; pronoun: "du" | "sie" };
  couple: CoupleConfig;
  dates: DatesConfig;
  episodes: Episode[];
  milestones: Milestone[];
  letters: Letter[];
  gallery: GalleryItem[];
  dreams: Dream[];
  promises: string[]; // From legacy fortsetzung
  media: MediaConfig;
  music: MusicConfig;
  interactions: InteractionConfig;
  theme: ThemeConfig;
}

export const content: ContentConfig = {
  meta: { siteTitle: "Unsere Geschichte", lang: "de", pronoun: "du" },
  couple: {
    you: "Romeo",
    partner: "Juliet",
    partnerNickname: "Juliet",
    signature: "Forever yours."
  },
  dates: {
    together: "2020-02-14",
    wedding: "2025-06-29",
    anniversaryMonthDay: "02-14"
  },
  episodes: [],
  milestones: [
    { title: "First Meet", date: "2019-08-14", emoji: "💫", prop: "heart", text: "The day the universe decided we should orbit each other." },
    { title: "First Talk", date: "2019-08-16", emoji: "💬", prop: "heart", text: "We talked for hours, and time forgot to move." },
    { title: "First Photo", date: "2019-09-03", emoji: "📸", prop: "heart", text: "That snapshot still feels like a warm hug." },
    { title: "First Trip", date: "2020-01-12", emoji: "🌍", prop: "heart", text: "A tiny adventure that felt like a forever memory." },
    { title: "First Fight", date: "2020-04-10", emoji: "😅", prop: "heart", text: "We learned how to choose each other again." },
    { title: "Today", date: "2026-02-09", emoji: "❤️", prop: "heart", text: "Still choosing you, every single day." },
    { title: "Forever", date: "2030-02-14", emoji: "♾️", prop: "heart", text: "A promise that keeps blooming." }
  ],
  letters: [
    {
      to: "My favorite human,",
      paragraphs: ["To my favorite human, thank you for turning ordinary days into glow moments."],
      typewriter: true
    },
    {
      to: "My love,",
      paragraphs: [
        "Every chapter with you feels like a gentle sunrise. I love the way you notice tiny details, the way you make silence feel safe, and the way your laugh spills into my day. This gift is a small memory box for us — a reminder that our story is still unfolding, softly and beautifully.",
        "Forever yours."
      ],
      typewriter: true
    }
  ],
  gallery: [
    { id: "g1", url: "", caption: "A soft moment" },
    { id: "g2", url: "", caption: "Our favorite memory" },
    { id: "g3", url: "", caption: "Somewhere we laughed" }
  ],
  promises: [
    "I will always be your calm.",
    "I will make ordinary days feel special.",
    "I will cheer for your dreams as if they were mine.",
    "I will keep learning how to love you better.",
    "I will keep choosing you, even on quiet days."
  ],
  dreams: [
    { id: "d1", icon: "🏡", title: "Dream Home", text: "A cozy place filled with morning coffee and late-night talks.", done: false },
    { id: "d2", icon: "✈️", title: "Travel", text: "Collecting sunsets, city lights, and handwritten postcards.", done: false },
    { id: "d3", icon: "🌱", title: "Life Goals", text: "Growing together, softly and steadily.", done: false }
  ],
  media: {
    cloudinary: { cloudName: "" },
    drive: { enabled: false }
  },
  music: {
    enabled: true,
    autoplay: false,
    url: "",
    volume: 0.6
  },
  interactions: {
    jaMoment: {
      question: "Will you be my Valentine?",
      yes: "Yes!",
      no: "No",
      afterYesTitle: "Das dachte ich mir.",
      afterYesText: "Für immer und einen Tag. Ich liebe Dich."
    },
    loveMeter: { enabled: false, question: "Wie sehr liebst Du mich?" },
    kissCounter: { enabled: true, milestones: { "10": "10 Küsse! 💕", "50": "50 Küsse! 💖", "100": "100 Küsse! 💘" } }
  },
  theme: {
    primary: "#ec4899",
    brown: "#b08968",
    cream: "#f3e4d6",
    lilac: "#a78bfa",
    ink: "#9d174d"
  }
};
