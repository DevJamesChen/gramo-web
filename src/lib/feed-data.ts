/** Playful, social-app avatar colors keyed by a stable seed. */
const AVATAR_COLORS = [
  "oklch(0.72 0.18 145)", // lime
  "oklch(0.7 0.16 250)", // blue
  "oklch(0.72 0.17 30)", // coral
  "oklch(0.74 0.15 300)", // violet
  "oklch(0.76 0.15 75)", // amber
  "oklch(0.72 0.14 195)", // teal
];

export function avatarColor(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

export type Story = {
  name: string;
  initials: string;
  color: string;
  live?: boolean;
};

export const stories: Story[] = [
  { name: "Jordan", initials: "JB", color: avatarColor("Jordan Blake"), live: true },
  { name: "Priya", initials: "PS", color: avatarColor("Priya Sharma") },
  { name: "Marcus", initials: "ML", color: avatarColor("Marcus Lee") },
  { name: "Aisha", initials: "AK", color: avatarColor("Aisha Khan"), live: true },
  { name: "Devon", initials: "DR", color: avatarColor("Devon Reyes") },
  { name: "Tom", initials: "TB", color: avatarColor("Tom Becker") },
  { name: "Sara", initials: "SD", color: avatarColor("Sara Diaz") },
  { name: "Leo", initials: "LM", color: avatarColor("Leo Martin") },
];

export type Macros = { p: number; c: number; f: number };

export type PostType = "achievement" | "milestone" | "meal" | "update";

export type Comment = { name: string; text: string };

export type FeedPost = {
  id: string;
  name: string;
  initials: string;
  color: string;
  handle: string;
  verified?: boolean;
  time: string;
  type: PostType;
  text: string;
  // media
  emoji?: string;
  stat?: string;
  statLabel?: string;
  badge?: string;
  mealName?: string;
  macros?: Macros;
  // engagement
  likes: number;
  likedBy: string[];
  reactions: { emoji: string; count: number }[];
  comments: number;
  topComment?: Comment;
};

export const feedPosts: FeedPost[] = [
  {
    id: "f1",
    name: "Priya Sharma",
    initials: "PS",
    color: avatarColor("Priya Sharma"),
    handle: "@priya",
    verified: true,
    time: "12m",
    type: "achievement",
    text: "Goal crushed before dinner. Consistency is finally clicking 💪",
    emoji: "🎯",
    stat: "152g",
    statLabel: "of 150g protein",
    badge: "Goal smashed",
    likes: 18,
    likedBy: ["Jordan", "Marcus"],
    reactions: [
      { emoji: "🔥", count: 18 },
      { emoji: "💪", count: 9 },
    ],
    comments: 3,
    topComment: { name: "Jordan", text: "Beast mode 🔥" },
  },
  {
    id: "f2",
    name: "Jordan Blake",
    initials: "JB",
    color: avatarColor("Jordan Blake"),
    handle: "@jblake",
    verified: true,
    time: "41m",
    type: "milestone",
    text: "One month, zero misses. The streak is real now.",
    emoji: "🔥",
    stat: "30",
    statLabel: "day streak",
    badge: "30 day streak",
    likes: 47,
    likedBy: ["Aisha", "Priya"],
    reactions: [
      { emoji: "🔥", count: 47 },
      { emoji: "🎉", count: 12 },
      { emoji: "💪", count: 8 },
    ],
    comments: 9,
    topComment: { name: "Aisha", text: "Unstoppable 👏" },
  },
  {
    id: "f3",
    name: "Marcus Lee",
    initials: "ML",
    color: avatarColor("Marcus Lee"),
    handle: "@marcus",
    time: "1h",
    type: "meal",
    text: "Five minute breakfast, 48g of protein. Hard to beat.",
    emoji: "🍳",
    mealName: "Egg white scramble + turkey",
    macros: { p: 48, c: 22, f: 12 },
    likes: 12,
    likedBy: ["Tom"],
    reactions: [{ emoji: "🔥", count: 12 }],
    comments: 1,
    topComment: { name: "Tom", text: "Recipe please 🙏" },
  },
  {
    id: "f4",
    name: "Devon Reyes",
    initials: "DR",
    color: avatarColor("Devon Reyes"),
    handle: "@devon",
    time: "2h",
    type: "milestone",
    text: "New protein PR. Down 18 lbs, up 9 lbs of muscle this year.",
    emoji: "🏅",
    stat: "171g",
    statLabel: "personal best",
    badge: "Personal best",
    likes: 31,
    likedBy: ["Priya", "Sara"],
    reactions: [
      { emoji: "🔥", count: 31 },
      { emoji: "💪", count: 14 },
    ],
    comments: 6,
    topComment: { name: "Sara", text: "Incredible progress 🙌" },
  },
  {
    id: "f5",
    name: "Aisha Khan",
    initials: "AK",
    color: avatarColor("Aisha Khan"),
    handle: "@aisha",
    verified: true,
    time: "3h",
    type: "achievement",
    text: "Perfect week. Hit my target all seven days.",
    emoji: "✅",
    stat: "7 / 7",
    statLabel: "days on goal",
    badge: "Perfect week",
    likes: 24,
    likedBy: ["Jordan", "Devon"],
    reactions: [
      { emoji: "🔥", count: 24 },
      { emoji: "🎉", count: 9 },
    ],
    comments: 4,
    topComment: { name: "Jordan", text: "Goals 👏" },
  },
  {
    id: "f6",
    name: "Tom Becker",
    initials: "TB",
    color: avatarColor("Tom Becker"),
    handle: "@tombecker",
    time: "5h",
    type: "meal",
    text: "Sheet-pan salmon night. Easy 39g and zero cleanup.",
    emoji: "🐟",
    mealName: "Sheet-pan salmon + greens",
    macros: { p: 39, c: 18, f: 20 },
    likes: 8,
    likedBy: ["Marcus"],
    reactions: [{ emoji: "🔥", count: 8 }],
    comments: 2,
    topComment: { name: "Marcus", text: "Adding this to the rotation" },
  },
];

export type Suggestion = {
  name: string;
  initials: string;
  color: string;
  handle: string;
  mutual: number;
};

export const suggested: Suggestion[] = [
  { name: "Sara Diaz", initials: "SD", color: avatarColor("Sara Diaz"), handle: "@saralifts", mutual: 6 },
  { name: "Leo Martin", initials: "LM", color: avatarColor("Leo Martin"), handle: "@leomacros", mutual: 4 },
  { name: "Nina Park", initials: "NP", color: avatarColor("Nina Park"), handle: "@ninaeats", mutual: 9 },
];
