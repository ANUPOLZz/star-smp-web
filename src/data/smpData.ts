export interface RuleEntry {
  id: string;
  number: string;
  category: RuleCategory;
  title: string;
  description: string;
  severity: 'Warning' | 'Temp Ban' | 'Perm Ban';
}

export type RuleCategory = 'general' | 'survival' | 'economy' | 'chat';

export interface VoteSite {
  id: string;
  name: string;
  cooldown: string;
  reward: string;
  url: string;
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  accent: 'gold' | 'purple';
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface SectionItem {
  id: string;
  top: number;
  height: number;
}

export const SERVER_INFO = {
  name: 'STAR SMP',
  ip: 'play.starsmp.top',
  bedrockIp: 'bedrock.starsmp.top',
  bedrockPort: '19132',
  javaVersion: '1.20.4 – 1.21.4',
  bedrockVersion: '1.21.x',
  playersOnline: 1248,
  maxPlayers: 2500,
  // Configurable external store URL — replace with your live Tebex/CraftingStore link
  storeUrl: 'https://store.starsmp.net',
  discordUrl: 'https://discord.com/invite/Qq4e5tfGfh',
  youtubeUrl: 'https://www.youtube.com/@techradhegamer',
  discordMembers: '18,400+',
  logoPath: 'assets/aistudio/image_5816e25a.png',
};

export const SITE_COPY = {
  nav: {
    home: 'Home',
    store: 'Store',
    rules: 'Rules',
    other: 'Other',
    howToPlay: 'HOW TO PLAY ?',
    vote: 'Vote Rewards',
    staff: 'Staff Team',
    faq: 'FAQ & Support',
    community: 'Community Hub',
  },
  hero: {
    headlineLine1: 'Adventures',
    headlineLine2: 'are waiting for you',
    subtitle:
      'Discover huge survival worlds without any boundaries, packed with custom guilds, seasonal events, and thousands of friends.',
    playNow: 'PLAY NOW',
    copied: 'IP COPIED',
    playersOnline: 'Players online',
    scrollDown: 'SCROLL DOWN',
  },
  stats: [
    {
      value: 'Update',
      description:
        'We regularly ship fresh seasonal content and custom biomes so survival never grows stale.',
    },
    {
      value: '40K+',
      description:
        'A huge community of builders and adventurers trusts our world with verified player registrations.',
    },
    {
      value: '15+',
      description:
        'Dedicated high-clock nodes across global regions keep tick speed locked and ping minimal.',
    },
    {
      value: '24/7',
      description:
        'Our realm, economy systems, and active moderation staff stay online around the clock.',
    },
  ],
  store: {
    eyebrow: 'Official Webstore · Season IV',
    title: 'Support the realm on our store',
    subtitle:
      'Browse lifetime ranks, seasonal crate keys, cosmetics, and guild bundles on the official STAR SMP store. Instant in-game delivery for Java and Bedrock.',
    ctaLabel: 'GO TO STORE',
    highlights: [
      {
        title: 'Lifetime Ranks',
        description: 'Star, Nova, and Monarch tiers with extra homes, kits, and priority queue.',
      },
      {
        title: 'Crate Keys',
        description: 'Amethyst and Starfall seasonal keys packed with trims and relic gear.',
      },
      {
        title: 'Royal Cosmetics',
        description: 'Toggleable purple-gold wing particles and orbiting star companions.',
      },
    ],
  },
  rules: {
    eyebrow: 'Guidelines · Fair Play',
    title: 'Server Rules',
    subtitle:
      'Clear, fair guidelines that protect builds, trade, and competitive survival play for everyone.',
  },
  community: {
    eyebrow: 'Community · Vote & Support',
    title: 'Connect & Community',
    subtitle:
      'Join on Java or Bedrock, claim daily vote rewards, meet the staff, or check quick answers.',
  },
};

export const RULES_LIST: RuleEntry[] = [
  {
    id: 'r1',
    number: '01',
    category: 'general',
    title: 'Respect every player and staff member',
    description:
      'Harassment, hate speech, doxxing, or targeted bullying is strictly prohibited in game, on Discord, and on forums.',
    severity: 'Perm Ban',
  },
  {
    id: 'r2',
    number: '02',
    category: 'general',
    title: 'No hacked clients or unfair modifications',
    description:
      'X-ray texture packs, flight hacks, kill aura, and automated baritone bots are banned. Optifine, Sodium, and minimaps without entity radar are allowed.',
    severity: 'Perm Ban',
  },
  {
    id: 'r3',
    number: '03',
    category: 'general',
    title: 'Do not abuse bugs or duplication exploits',
    description:
      'Report any economy or chunk duplication glitches immediately to staff. Concealing or profiting from exploits results in a full wipe.',
    severity: 'Perm Ban',
  },
  {
    id: 'r4',
    number: '04',
    category: 'survival',
    title: 'No griefing inside or directly bordering claims',
    description:
      'Protected claims cannot be vandalized, lavacast, or surrounded with cobble monsters to block player entrances.',
    severity: 'Temp Ban',
  },
  {
    id: 'r5',
    number: '05',
    category: 'survival',
    title: 'Fair PvP and no combat logging',
    description:
      'Disconnecting to escape combat triggers an automatic drop penalty. Spawn trapping or TP-killing new players is not allowed.',
    severity: 'Temp Ban',
  },
  {
    id: 'r6',
    number: '06',
    category: 'survival',
    title: 'Keep redstone farms lag-friendly',
    description:
      'Massive chunk loaders, infinite entity stacks, and unthrottled clock loops will be paused if they drop server TPS below 19.',
    severity: 'Warning',
  },
  {
    id: 'r7',
    number: '07',
    category: 'economy',
    title: 'Honor all player-to-player trades',
    description:
      'Scamming items, fake auction pricing, or promising rank gifts in exchange for in-game coins without fulfilling is forbidden.',
    severity: 'Temp Ban',
  },
  {
    id: 'r8',
    number: '08',
    category: 'economy',
    title: 'No real-money trading (RMT)',
    description:
      'Selling in-game currency, spawners, or accounts for real cash or gift cards outside the official store leads to permanent removal.',
    severity: 'Perm Ban',
  },
  {
    id: 'r9',
    number: '09',
    category: 'chat',
    title: 'Keep global chat clean and readable',
    description:
      'Avoid spamming messages, flooding all-caps text, advertising outside servers, or posting shortened suspicious links.',
    severity: 'Warning',
  },
  {
    id: 'r10',
    number: '10',
    category: 'chat',
    title: 'English in global chat channel',
    description:
      'Please use English in public global chat so moderation stays clear. Feel free to use any language in party, guild, or private messages.',
    severity: 'Warning',
  },
];

export const VOTE_SITES: VoteSite[] = [
  { id: 'v1', name: 'Minecraft-MP', cooldown: 'Every 24h', reward: '1× Vote Key + $2,500', url: 'https://minecraft-mp.com' },
  { id: 'v2', name: 'Planet Minecraft', cooldown: 'Every 24h', reward: '1× Vote Key + 500 Claim Blocks', url: 'https://planetminecraft.com' },
  { id: 'v3', name: 'TopG Servers', cooldown: 'Every 12h', reward: '2× Star Tokens + $1,500', url: 'https://topg.org' },
  { id: 'v4', name: 'MinecraftServers.org', cooldown: 'Every 24h', reward: '1× Vote Key + XP Bottle Pack', url: 'https://minecraftservers.org' },
];

export const STAFF_TEAM: StaffMember[] = [
  { id: 's1', name: 'Starlight_Dev', role: 'Owner & Lead Architect', specialty: 'Core systems & seasonal design', accent: 'gold' },
  { id: 's2', name: 'VoidScribe', role: 'Network Administrator', specialty: 'Infrastructure, TPS & anti-cheat', accent: 'purple' },
  { id: 's3', name: 'CrownKeeper', role: 'Community Manager', specialty: 'Events, guilds & creator programs', accent: 'gold' },
  { id: 's4', name: 'AmethystMod', role: 'Senior Moderator', specialty: 'Appeals, claims & player support', accent: 'purple' },
];

export const FAQ_LIST: FaqEntry[] = [
  {
    id: 'f1',
    question: 'Can Bedrock (PE, Console, Switch) players join Java players?',
    answer:
      `Yes. Use ${SERVER_INFO.bedrockIp} with port ${SERVER_INFO.bedrockPort} to enter the exact same survival realm alongside Java ${SERVER_INFO.javaVersion} players.`,
  },
  {
    id: 'f2',
    question: 'How do I claim my base so nobody can grief it?',
    answer:
      'Type /kit starter to receive a Golden Shovel, then right-click opposite corners of your build to lock down your land immediately.',
  },
  {
    id: 'f3',
    question: 'Do ranks or purchases carry over between seasons?',
    answer:
      'All lifetime ranks, cosmetics, companions, and chat prefixes carry over permanently. Only survival inventory and coins reset on major seasonal launches.',
  },
  {
    id: 'f4',
    question: 'Where do I appeal a ban or report a player?',
    answer:
      'Open a ticket inside the #support channel on our Discord server with your Minecraft username and any screenshots or clip links.',
  },
];
