import { ChannelInfo, PricingPlan, Testimonial, FAQItem } from "./types";

export const CHANNELS: ChannelInfo[] = [
  {
    id: "ghost",
    name: "Ghost & Newsletter Blogs",
    icon: "BookOpen",
    color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
    borderColor: "border-emerald-500/40",
    hoverColor: "hover:border-emerald-400/80",
    bgColor: "bg-emerald-500/10",
    badgeBg: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    placeholder: "Blog Post Formatting (Ghost, Medium, WordPress)",
    limitDesc: "Handles SEO Title suggestions, logical heading hierarchies, and quick blockquote summaries.",
    sampleInput: "# The Power of Slow Compounding in Modern Softwares\n\nSoftware scales because of the zero-cost distribution model, but true longevity is achieved through small, compounding code habits that developers execute every single day.\n\n## 1. Eliminate Technical Debt Daily\nInstead of staging massive refactoring events every six months, write clean, self-documenting parameters and run linting checks before every deployment. A tidy workspace boosts execution velocity by 40%.\n\n## 2. Standardize Configuration Files\nCreating unified blueprints like `.env.example` and static metadata schemas prevents setup bugs and ensures anyone on your team can boot up the developer container within 60 seconds of cloning the repository.\n\n> \"The software that handles complexity is the software that remains read-focused and Modular.\"\n\nBy building iteratively, we protect developer momentum and deliver consistent value to end customers without burnouts.",
  },
  {
    id: "twitter_thread",
    name: "Twitter/X Thread",
    icon: "Twitter",
    color: "text-sky-400 bg-sky-500/10 border-sky-500/30",
    borderColor: "border-sky-500/40",
    hoverColor: "hover:border-sky-400/80",
    bgColor: "bg-sky-500/10",
    badgeBg: "bg-sky-500/20 text-sky-300 border-sky-500/30",
    placeholder: "Segmented Viral Twitter Thread (<280 chars per tweet)",
    limitDesc: "Auto-segments markdown sections into distinct numbered tweets with high-converting hooks.",
    sampleInput: "# Why 90% of Content Creators Fail to Scale Multi-Channel\n\nContent creators spend 8 hours writing a pristine post, only to end up with a single publisher link.\n\nHere's the brutal truth:\n- Reformatting one article into social threads, newsletters, and blog posts takes 4x more time than writing the actual post.\n- Standard copy-paste breaks header layouts, links, and bold highlights.\n- Manual labor leads to posting friction.\n\nThe real solution isn't writing more content. It's automating the distribution formatting without losing markdown formatting control. Streamline your distribution engine first so your source of truth stays secure in your markdown files.",
  },
  {
    id: "linkedin",
    name: "LinkedIn Post",
    icon: "Linkedin",
    color: "text-blue-400 bg-blue-500/10 border-blue-500/30",
    borderColor: "border-blue-500/40",
    hoverColor: "hover:border-blue-400/80",
    bgColor: "bg-blue-500/10",
    badgeBg: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    placeholder: "High-Engagement LinkedIn Update (Line breaks & key metrics)",
    limitDesc: "Optimized for the LinkedIn feed algorithm with hooky layouts, action bullets, and professional engagement prompts.",
    sampleInput: "# The Hidden Publishing Tax in the Creator Economy\n\nEvery week, technical founders and creators write brilliant articles in Markdown. \n\nThen, the \"publishing tax\" hits.\n\n- Ghost needs HTML inline configurations.\n- Substack rejects complex header styling.\n- LinkedIn demands specific line breaks to catch attention in the feed.\n- X threads have tight character structures.\n\nSuddenly, 3 extra hours are burned formatting the exact same idea. That's not creative work—it's formatting gymnastics.\n\nWe are building a publisher called Fmttr that acts as an active transformer. You supply one clean markdown file. We produce tailored, platform-native code ready to ship.",
  },
  {
    id: "newsletter",
    name: "Platform Newsletters",
    icon: "Mail",
    color: "text-amber-400 bg-amber-500/10 border-amber-500/30",
    borderColor: "border-amber-500/40",
    hoverColor: "hover:border-amber-400/80",
    bgColor: "bg-amber-500/10",
    badgeBg: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    placeholder: "Substack & Beehiiv Newsletter Digest",
    limitDesc: "Friendly, direct conversational tone with high open-rate title ideas and dedicated reader CTAs.",
    sampleInput: "# Transforming Inactive Workflows into Automated Distribution Engines\n\nHello friends,\n\nI spent yesterday talking to 15 different authors who write in Obsidian and Ghost. Every single one of them shared a common complaint: they hate the labor of publishing.\n\nThey write easily in Markdown because it's fast and offline. But copy-pasting it into mailing lists mumbles up bullet lists and scrambles text blocks. \n\nWhat if we could treat markdown document as the absolute source of truth? Any edits sync across Ghost, Substack, and social queues instantly. \n\nIn this newsletter, I outline the initial Fmttr architecture. Let me know what integrations you want to see next!",
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "basic",
    name: "Markdown Magic Basic",
    price: 0,
    period: "forever",
    description: "Perfect for testing workflows and casual hobbyists.",
    features: [
      "2 platform-specific conversions",
      "Standard template engine styles",
      "Manual copy-paste output",
      "Up to 3 active files per month",
      "Access to basic community support"
    ],
    ctaText: "Choose Free",
    bestFor: "Attract initial users & demonstrate value",
  },
  {
    id: "starter",
    name: "Magic Starter Plan",
    price: 15,
    period: "month",
    description: "Perfect for consistent solo creators ready to automate publishing.",
    features: [
      "Convert to ALL supported platforms (Ghost, LinkedIn, Twitter, Newsletters)",
      "V1 formatting automation engine",
      "Ghost & Buffer API connections",
      "Unlimited active markdown files",
      "Next-day email customer support"
    ],
    ctaText: "Get Started",
    bestFor: "Validate product feasibility & go-to-market",
    badge: "Most Popular",
  },
  {
    id: "pro",
    name: "Magic Pro Plan",
    price: 49,
    period: "month",
    description: "For creators seeking maximum brand consistency & advanced intelligence.",
    features: [
      "Everything in Starter Plan",
      "Advanced AI copy optimization engine",
      "Custom templating presets",
      "Analytics dashboards across platforms",
      "Background credential authentication",
      "Priority instant chat support"
    ],
    ctaText: "Go Pro",
    bestFor: "Unlock full cross-channel scale",
  },
  {
    id: "team",
    name: "Scale Team Plan",
    price: 99,
    period: "month",
    description: "For agencies and teams running high-volume distribution setups.",
    features: [
      "Everything in Pro Plan",
      "Multi-user team collaboration spaces",
      "Collaborative markdown editor",
      "Advanced API quota with priority nodes",
      "Dedicated account strategist"
    ],
    ctaText: "Contact Sales",
    bestFor: "High-volume content production squads",
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote: "Fmttr turns my Obsidian files into Substack and LinkedIn posts in 4 seconds. I used to spend Sunday afternoons reformatting headers and links. Now I just click convert and sync. Cannot live without this automation.",
    name: "Marcus Aurel",
    title: "Author of The Solopreneur Digest",
    company: "120K+ Subscribers",
    rating: 5,
    avatarSeed: "marcus",
  },
  {
    id: "t2",
    quote: "As a dev educator, I only write in Markdown. Handing my markdown files over to Fmttr to auto-segment into Twitter threads and clean LinkedIn posts has literally doubled my audience engagement without extra writing time.",
    name: "Sarah Chen",
    title: "Senior Backend Advocate",
    company: "DevGuides.io",
    rating: 5,
    avatarSeed: "sarah",
  },
  {
    id: "t3",
    quote: "Our marketing agency is in Obsidian all day. Fmttr handles matching each social algorithm's character limits and style. It pays for itself after the very first article distribution.",
    name: "Devon Miller",
    title: "Growth Lead",
    company: "Aura Creative Agency",
    rating: 5,
    avatarSeed: "devon",
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq1",
    category: "product",
    question: "Do I have to move away from my current markdown editor?",
    answer: "Absolutely not! Fmttr is designed to fit right into your existing writing stack. You keep writing in Obsidian, Typora, VS Code, or Notion. Once you are finished, you drag-and-drop or copy-paste your Markdown file into Fmttr to distribute it.",
  },
  {
    id: "faq2",
    category: "integrations",
    question: "Which publishing channels are supported right now?",
    answer: "We support one-click publishing or output optimization for Ghost blogs, Substack, Medium, Twitter/X threads, and LinkedIn professional feeds. More integrations (such as WordPress, Beehiiv, Maven, and LinkedIn Articles) are currently being developed for our Version 2 schedule.",
  },
  {
    id: "faq3",
    category: "security",
    question: "How are my platform credentials handled?",
    answer: "We take security extremely seriously. All platform credentials and API tokens are encrypted at-rest using military-grade AES-256 blocks, and refresh cycles are processed securely via background server authentication routines that never expose keys to the client browser.",
  },
  {
    id: "faq4",
    category: "pricing",
    question: "Is there really a free option?",
    answer: "Yes, our 'Markdown Magic Basic' plan is forever free! It allows you to convert markdown files into 2 destination channels with a monthly file cap. It's the perfect starter setup for new creators to experience the power of instant refortmatting.",
  },
  {
    id: "faq5",
    category: "product",
    question: "How does the AI ensure my formatting doesn't break?",
    answer: "Fmttr features a contextual translation middleware layer. It doesn't just copy text—it maps your document headers to what each destination platform officially structures. For example, it automatically truncates characters inside Twitter limits, formats LinkedIn feed bold unicode, and retains code styling elements inside Ghost blogs.",
  }
];

export const TRUST_PLATFORM_LOGOS = [
  { name: "Obsidian", icon: "Hexagon" },
  { name: "Ghost Blog", icon: "Ghost" },
  { name: "Substack", icon: "Bookmark" },
  { name: "Twitter/X", icon: "Twitter" },
  { name: "LinkedIn", icon: "Linkedin" },
  { name: "Notion", icon: "Square" }
];
