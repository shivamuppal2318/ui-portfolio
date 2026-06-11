export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServicePageData = {
  slug: string;
  navLabel: string;
  heroLabel: string;
  heroTitle: string;
  heroSummary: string;
  intro: string[];
  reasonsTitle: string;
  reasonsIntro: string;
  reasons: string[];
  coreServicesTitle: string;
  coreServices: Array<{
    title: string;
    description: string;
    bullets: string[];
  }>;
  processTitle: string;
  process: Array<{
    step: string;
    title: string;
    description: string;
  }>;
  whyTitle: string;
  whyPoints: Array<{
    title: string;
    description: string;
  }>;
  industriesTitle: string;
  industries: string[];
  faqs: ServiceFaq[];
  closingTitle: string;
  closingText: string;
  closingCta: string;
};

export const servicePages: ServicePageData[] = [
  {
    slug: "website-design-development",
    navLabel: "Website Design & Development",
    heroLabel: "Digital Experience",
    heroTitle: "Your website should do more than look good.",
    heroSummary:
      "We design and develop websites that combine brand identity, user experience, performance, and conversion strategy to help businesses attract, engage, and convert the right audience.",
    intro: [
      "A website is often the first interaction people have with your brand. Within seconds, visitors decide whether to trust your business, explore further, or leave.",
      "Whether you are a startup launching your first site or an established business planning a complete digital transformation, we create websites that support business goals instead of just filling space online.",
    ],
    reasonsTitle: "Why your business needs a strategic website",
    reasonsIntro:
      "Many businesses invest in websites that look attractive but fail to generate results. A strong website should operate like a growth asset.",
    reasons: [
      "Represent your brand professionally",
      "Build trust with potential customers",
      "Deliver a seamless user experience",
      "Rank well on search engines",
      "Generate leads and sales",
      "Scale as your business grows",
    ],
    coreServicesTitle: "Our website design and development services",
    coreServices: [
      {
        title: "Custom Website Design",
        description:
          "Every brand is unique, and your website should be too. We create custom designs tailored to your identity, audience, and business objectives.",
        bullets: [
          "Custom UI/UX design",
          "Mobile-responsive layouts",
          "Brand-focused visual design",
          "User journey optimization",
          "Conversion-oriented structure",
        ],
      },
      {
        title: "Website Development",
        description:
          "Our development team transforms concepts into fast, secure, and scalable websites using modern technologies and best practices.",
        bullets: [
          "Responsive development",
          "Fast loading speeds",
          "Secure website architecture",
          "Scalable development frameworks",
          "Cross-browser compatibility",
        ],
      },
      {
        title: "Business Websites, eCommerce, Landing Pages & Redesigns",
        description:
          "From service-led websites to online stores and focused landing pages, we build digital experiences aligned with the exact job your site needs to do.",
        bullets: [
          "Professional business websites",
          "eCommerce development",
          "Landing page design",
          "Website redesign services",
          "Ongoing optimization support",
        ],
      },
    ],
    processTitle: "Our website development process",
    process: [
      {
        step: "01",
        title: "Discovery & Strategy",
        description: "We start by understanding your business, audience, goals, and competitors.",
      },
      {
        step: "02",
        title: "Information Architecture",
        description: "We organize your website structure to create intuitive user journeys.",
      },
      {
        step: "03",
        title: "Design & User Experience",
        description: "Our designers create visually engaging layouts that reflect your brand.",
      },
      {
        step: "04",
        title: "Development",
        description: "We build with clean code, responsive functionality, and performance optimization.",
      },
      {
        step: "05",
        title: "Testing & Quality Assurance",
        description: "Every page, feature, and interaction is thoroughly tested before launch.",
      },
      {
        step: "06",
        title: "Launch & Ongoing Support",
        description: "We ensure a smooth launch and provide support for future growth and updates.",
      },
    ],
    whyTitle: "Why choose Anti-Agency",
    whyPoints: [
      {
        title: "Brand-first approach",
        description: "We do not just build websites. We create digital experiences that strengthen your brand.",
      },
      {
        title: "Performance focused",
        description: "Every website is optimized for speed, usability, and conversions.",
      },
      {
        title: "SEO-ready development",
        description: "Technical SEO best practices are implemented from the beginning.",
      },
      {
        title: "End-to-end expertise",
        description: "Strategy, branding, design, development, content, and optimization under one roof.",
      },
    ],
    industriesTitle: "Industries we serve",
    industries: [
      "Professional Services",
      "Healthcare",
      "Real Estate",
      "Education",
      "Hospitality",
      "eCommerce",
      "Technology",
      "Coaching & Consulting",
      "Manufacturing",
      "Local Businesses",
    ],
    faqs: [
      {
        question: "How long does it take to build a website?",
        answer: "Timelines vary by complexity, features, and content. Most business websites are completed within a few weeks, while larger builds need more time.",
      },
      {
        question: "Will my website be mobile-friendly?",
        answer: "Yes. Every website we build is fully responsive and optimized for mobile, tablet, and desktop devices.",
      },
      {
        question: "Do you provide SEO services?",
        answer: "Yes. We implement SEO-friendly development practices and can support ongoing SEO and content strategy.",
      },
      {
        question: "Can you redesign my existing website?",
        answer: "Absolutely. We can modernize your site while improving user experience, performance, and conversion opportunities.",
      },
      {
        question: "Do you provide website maintenance?",
        answer: "Yes. We offer maintenance, updates, monitoring, and support packages.",
      },
    ],
    closingTitle: "Ready to build a website that works?",
    closingText:
      "Your website should be more than an online presence. It should be a growth engine for your business.",
    closingCta: "Partner with Anti-Agency to create a website that reflects your brand, engages your audience, and drives measurable results.",
  },
  {
    slug: "branding-packaging",
    navLabel: "Branding & Packaging",
    heroLabel: "Identity System",
    heroTitle: "Build a brand people remember.",
    heroSummary:
      "We create brand identities and packaging systems that build recognition, trust, emotional connection, and differentiation across every touchpoint.",
    intro: [
      "A logo alone does not make a brand. A strong brand communicates who you are, what you stand for, and why customers should choose you over competitors.",
      "From strategy and visual identity to packaging and brand guidelines, we develop cohesive brand experiences designed for long-term growth.",
    ],
    reasonsTitle: "Why branding matters",
    reasonsIntro:
      "Your brand is more than visuals. It is the perception people have of your business, and that perception shapes growth.",
    reasons: [
      "Build customer trust and credibility",
      "Increase brand recognition",
      "Create emotional connections",
      "Differentiate from competitors",
      "Support premium pricing",
      "Improve customer loyalty",
      "Strengthen marketing effectiveness",
    ],
    coreServicesTitle: "Our branding and packaging services",
    coreServices: [
      {
        title: "Brand Strategy",
        description:
          "We define purpose, positioning, audience, values, messaging, and competitive advantage before design starts.",
        bullets: [
          "Brand discovery workshops",
          "Market and competitor research",
          "Brand positioning",
          "Customer persona development",
          "Messaging strategy",
          "Brand architecture planning",
        ],
      },
      {
        title: "Logo Design, Visual Identity & Messaging",
        description:
          "We build visual systems and voice frameworks that create consistency across websites, social media, advertising, packaging, and customer interactions.",
        bullets: [
          "Logo design",
          "Typography systems",
          "Color palette development",
          "Visual language creation",
          "Tone of voice guidelines",
          "Tagline and story development",
        ],
      },
      {
        title: "Brand Guidelines & Packaging Design",
        description:
          "From usage rules to retail packaging, we make sure the brand works clearly in the market and consistently across every application.",
        bullets: [
          "Brand guidelines",
          "Retail packaging design",
          "Label and box design",
          "Bottle and container packaging",
          "Luxury and cosmetic packaging",
          "Packaging strategy and shelf impact",
        ],
      },
    ],
    processTitle: "Our branding and packaging process",
    process: [
      { step: "01", title: "Brand Discovery", description: "We learn about your business, audience, industry, and goals." },
      { step: "02", title: "Research & Strategy", description: "We identify opportunities to position your brand effectively in the market." },
      { step: "03", title: "Concept Development", description: "Creative concepts are developed to align with your brand vision." },
      { step: "04", title: "Design & Refinement", description: "Strategic ideas are transformed into polished visual assets and packaging systems." },
      { step: "05", title: "Guidelines & Delivery", description: "You receive the files, standards, and assets needed for consistent execution." },
    ],
    whyTitle: "Why choose Anti-Agency",
    whyPoints: [
      { title: "Brand-first thinking", description: "We build brands from the inside out so every design decision supports business objectives." },
      { title: "Strategic creativity", description: "Every logo, visual element, and package is backed by research and strategy." },
      { title: "Consistent brand systems", description: "We create identities that scale across digital, print, packaging, and marketing channels." },
      { title: "Long-term growth perspective", description: "We do not design only for today. We build brands prepared for future growth." },
    ],
    industriesTitle: "Industries we work with",
    industries: [
      "Consumer Goods",
      "Food & Beverage",
      "Health & Wellness",
      "Beauty & Cosmetics",
      "Fashion & Apparel",
      "Technology",
      "Hospitality",
      "Retail",
      "Professional Services",
      "Startups & Emerging Brands",
    ],
    faqs: [
      {
        question: "Do I need branding if I already have a logo?",
        answer: "Yes. A logo is only one part of a brand. Strong branding also includes strategy, messaging, visual identity, positioning, and customer perception.",
      },
      {
        question: "Can you redesign an existing brand?",
        answer: "Yes. We can modernize your brand while preserving the elements customers already recognize and trust.",
      },
      {
        question: "What industries do you create packaging for?",
        answer: "We work across food, beverages, cosmetics, wellness products, consumer goods, retail, and more.",
      },
      {
        question: "Will I receive editable brand files?",
        answer: "Yes. Upon project completion, we provide the assets and files needed for future use.",
      },
      {
        question: "Can branding and packaging be developed together?",
        answer: "Yes. Building both together often creates a stronger and more cohesive brand experience.",
      },
    ],
    closingTitle: "Create a brand that stands out.",
    closingText:
      "Your brand is one of your business's most valuable assets, and it should be designed to create recognition, trust, and preference.",
    closingCta: "Whether you are launching a product, building a new identity, or reimagining an existing one, Anti-Agency helps transform ideas into memorable brand experiences.",
  },
  {
    slug: "social-media-marketing",
    navLabel: "Social Media Management & Marketing",
    heroLabel: "Audience Growth",
    heroTitle: "Build a social presence that drives real business growth.",
    heroSummary:
      "We create strategic social media ecosystems that support brand awareness, engagement, lead generation, and long-term growth instead of random posting.",
    intro: [
      "Social media is where brands build communities, establish credibility, influence buying decisions, and create meaningful relationships with their audience.",
      "Our approach combines branding, content strategy, creative storytelling, audience engagement, and performance marketing to help your business stand out in a crowded digital landscape.",
    ],
    reasonsTitle: "Why social media matters",
    reasonsIntro:
      "Your customers already spend hours every day on social platforms. The issue is not whether your brand should be there, but whether it is making an impact.",
    reasons: [
      "Increase brand awareness",
      "Build trust and credibility",
      "Generate quality leads",
      "Strengthen customer relationships",
      "Drive website traffic",
      "Improve customer retention",
      "Support long-term business growth",
    ],
    coreServicesTitle: "Our social media management services",
    coreServices: [
      {
        title: "Strategy & Planning",
        description:
          "We develop customized plans aligned with your brand identity, business goals, audience behavior, and industry trends.",
        bullets: [
          "Social media audits",
          "Competitor analysis",
          "Platform selection strategy",
          "Audience research",
          "Content planning",
          "Growth strategy development",
        ],
      },
      {
        title: "Content Creation & Account Management",
        description:
          "We create and manage content systems that educate, entertain, inspire, and convert while keeping your brand consistent.",
        bullets: [
          "Graphic design",
          "Carousel posts",
          "Reels and short videos",
          "Caption writing",
          "Scheduling and profile optimization",
          "Community management",
        ],
      },
      {
        title: "Campaigns, Advertising & Platform Support",
        description:
          "From organic campaigns to paid growth, we help brands build presence and performance across the right channels.",
        bullets: [
          "Lead generation campaigns",
          "Product launch campaigns",
          "Paid social advertising",
          "Creative development and ad copy",
          "Instagram, LinkedIn, YouTube, TikTok, X, and Facebook support",
          "Performance monitoring and optimization",
        ],
      },
    ],
    processTitle: "Our social media process",
    process: [
      { step: "01", title: "Discovery & Brand Analysis", description: "We understand your business, goals, audience, and market position." },
      { step: "02", title: "Strategy Development", description: "We create a custom social roadmap aligned with your growth objectives." },
      { step: "03", title: "Content Creation", description: "Our team develops content tailored to your audience and brand voice." },
      { step: "04", title: "Publishing & Management", description: "We manage scheduling, posting, engagement, and community interaction." },
      { step: "05", title: "Performance Tracking", description: "We monitor analytics and optimize based on results." },
      { step: "06", title: "Growth & Scaling", description: "As your audience grows, we refine campaigns and content systems to maximize impact." },
    ],
    whyTitle: "Why choose Anti-Agency",
    whyPoints: [
      { title: "Brand-first approach", description: "Every strategy is built around strengthening your identity and positioning." },
      { title: "Consistent content systems", description: "We create structured content frameworks that maintain quality and consistency." },
      { title: "Creative storytelling", description: "We turn expertise, products, and services into content that actually resonates." },
      { title: "Full-service support", description: "Planning, creation, management, and advertising are handled as one system." },
    ],
    industriesTitle: "Industries we serve",
    industries: [
      "Startups",
      "Coaches & Consultants",
      "Healthcare",
      "Real Estate",
      "Education",
      "Hospitality",
      "eCommerce",
      "Technology",
      "Retail Brands",
      "Professional Services",
    ],
    faqs: [
      {
        question: "How often should my business post on social media?",
        answer: "Posting frequency depends on your goals, audience, and platforms. We build a schedule around what your business actually needs.",
      },
      {
        question: "Do you create the content?",
        answer: "Yes. We handle planning, design, captions, video support, and publishing.",
      },
      {
        question: "Can you manage multiple platforms?",
        answer: "Absolutely. We can manage one platform or several as part of a unified strategy.",
      },
      {
        question: "Do you run paid advertising campaigns?",
        answer: "Yes. We create and manage paid campaigns to support awareness, leads, and sales.",
      },
      {
        question: "How do you measure success?",
        answer: "We track reach, engagement, follower growth, traffic, leads, conversions, and campaign performance.",
      },
    ],
    closingTitle: "Turn followers into customers.",
    closingText:
      "Social media should do more than generate likes. It should build your brand, strengthen customer relationships, and contribute to business growth.",
    closingCta: "Ready to grow your brand on social media? Let’s build the strategy properly.",
  },
  {
    slug: "video-production",
    navLabel: "Video Shoots & Editing",
    heroLabel: "Motion Storytelling",
    heroTitle: "Bring your brand story to life through video.",
    heroSummary:
      "We create videos that do more than look good. From concept development and shoots to editing and post-production, every piece is designed to strengthen your brand and support business goals.",
    intro: [
      "In today's digital world, video is one of the most powerful ways to capture attention, build trust, and connect with your audience.",
      "Whether it is a brand film, social reel, product showcase, corporate video, or promotional campaign, high-quality video content helps businesses communicate faster and more effectively.",
    ],
    reasonsTitle: "Why video matters for your brand",
    reasonsIntro:
      "Consumers increasingly choose video over text and static visuals. A well-produced video can build both brand perception and commercial momentum.",
    reasons: [
      "Increase brand awareness",
      "Build trust and credibility",
      "Improve audience engagement",
      "Explain products and services effectively",
      "Generate leads and conversions",
      "Enhance social media performance",
      "Strengthen customer relationships",
    ],
    coreServicesTitle: "Our video production services",
    coreServices: [
      {
        title: "Brand, Promotional & Product Videos",
        description:
          "We tell your story and present offers, products, and campaigns through content designed to communicate clearly and drive action.",
        bullets: [
          "Brand story videos",
          "Promotional videos",
          "Product demonstrations",
          "Product showcases",
          "eCommerce video content",
        ],
      },
      {
        title: "Corporate, Social & Event Content",
        description:
          "We create video systems built for modern channels, internal communication, and public-facing brand visibility.",
        bullets: [
          "Corporate presentations",
          "Recruitment and training videos",
          "Instagram Reels and YouTube Shorts",
          "TikTok and LinkedIn videos",
          "Event coverage and highlight reels",
        ],
      },
      {
        title: "Editing & Post-Production",
        description:
          "Great footage becomes effective content through precise editing, polish, and platform-ready finishing.",
        bullets: [
          "Professional video editing",
          "Color correction and grading",
          "Motion graphics",
          "Sound design and audio enhancement",
          "Subtitle and caption integration",
          "Brand graphics and animations",
        ],
      },
    ],
    processTitle: "Our video production process",
    process: [
      { step: "01", title: "Discovery & Planning", description: "We understand your goals, audience, message, and requirements." },
      { step: "02", title: "Creative Concept Development", description: "We develop concepts, scripts, and visual direction aligned with brand strategy." },
      { step: "03", title: "Video Production", description: "Professional shoots are executed with the right equipment and production techniques." },
      { step: "04", title: "Editing & Post-Production", description: "Raw footage is transformed into polished content through editing and enhancements." },
      { step: "05", title: "Review & Refinement", description: "We collaborate with your team to align the final video with your vision." },
      { step: "06", title: "Delivery & Distribution Support", description: "Videos are optimized for websites, social, advertising, and digital platforms." },
    ],
    whyTitle: "Why choose Anti-Agency",
    whyPoints: [
      { title: "Brand-driven storytelling", description: "Every video is designed to strengthen identity and communicate clearly." },
      { title: "End-to-end production", description: "From concept creation to final delivery, we manage the full process." },
      { title: "Built for modern platforms", description: "We create content that works on websites, social channels, and campaigns." },
      { title: "Scalable content solutions", description: "Need one hero film or an ongoing content system? We can support both." },
    ],
    industriesTitle: "Industries we serve",
    industries: [
      "Startups",
      "Technology",
      "Healthcare",
      "Education",
      "Hospitality",
      "Real Estate",
      "Retail",
      "eCommerce",
      "Professional Services",
      "Coaches & Consultants",
    ],
    faqs: [
      {
        question: "Do you handle both video shoots and editing?",
        answer: "Yes. We provide complete video production services including planning, shooting, editing, and final delivery.",
      },
      {
        question: "Can you create content for social media platforms?",
        answer: "Yes. We specialize in short-form content such as Reels, Shorts, TikToks, and LinkedIn videos.",
      },
      {
        question: "Do you provide scriptwriting services?",
        answer: "Yes. We can assist with scripting, storyboarding, creative concepts, and messaging.",
      },
      {
        question: "Can you edit existing footage?",
        answer: "Yes. If you already have footage, we can turn it into professional, platform-ready content.",
      },
      {
        question: "How long does a video project take?",
        answer: "Timelines vary by scope, filming requirements, and editing complexity. We provide clear estimates during planning.",
      },
    ],
    closingTitle: "Create videos that make an impact.",
    closingText:
      "Attention is valuable, and video is one of the most effective ways to earn it across digital channels.",
    closingCta: "Ready to tell your story through video? Let’s create something remarkable together.",
  },
  {
    slug: "ai-implemented-content",
    navLabel: "AI-Implemented Content",
    heroLabel: "Intelligent Scale",
    heroTitle: "Smarter content. Faster growth. Stronger brands.",
    heroSummary:
      "We combine human creativity, brand strategy, and artificial intelligence to build content systems that help businesses stay visible, relevant, and competitive in an AI-driven world.",
    intro: [
      "Content is no longer just about publishing blogs or posting on social media. Brands need content that can be discovered by search engines, understood by AI platforms, trusted by audiences, and scaled efficiently.",
      "Our AI-implemented content services use AI to accelerate planning, creation, optimization, distribution, and analysis without replacing human strategy or brand judgment.",
    ],
    reasonsTitle: "Why modern brands need AI-powered content",
    reasonsIntro:
      "The way people discover information is changing. Search engines are no longer the only gateway, and content has to work for both humans and intelligent systems.",
    reasons: [
      "Scale content production efficiently",
      "Maintain brand consistency",
      "Improve search visibility",
      "Increase audience engagement",
      "Support lead generation",
      "Adapt to evolving search behaviors",
      "Stay competitive in an AI-first digital landscape",
    ],
    coreServicesTitle: "Our AI-implemented content services",
    coreServices: [
      {
        title: "AI Content Strategy & Website Content",
        description:
          "We create frameworks, content plans, and website copy systems that align AI capability with business goals and brand positioning.",
        bullets: [
          "Content audits",
          "Topic clustering",
          "Content funnel strategy",
          "Homepage and service page content",
          "Landing pages and about pages",
          "Website copy optimization",
        ],
      },
      {
        title: "SEO, GEO & Thought Leadership",
        description:
          "We optimize content for both traditional search and AI-driven discovery so brands stay discoverable across changing platforms.",
        bullets: [
          "Keyword research",
          "Topic authority development",
          "GEO optimization",
          "AI search visibility strategies",
          "Blog and thought leadership content",
          "Internal linking strategies",
        ],
      },
      {
        title: "Social Content Systems & Automation",
        description:
          "We design content workflows that reduce manual effort while maintaining quality, consistency, and brand voice.",
        bullets: [
          "Content calendars",
          "Caption creation",
          "Carousel and short-form video scripts",
          "Repurposing frameworks",
          "Publishing systems",
          "AI integration consulting",
        ],
      },
    ],
    processTitle: "Our content development process",
    process: [
      { step: "01", title: "Brand Discovery", description: "We understand your business, audience, positioning, and goals." },
      { step: "02", title: "Content Strategy Development", description: "We build a roadmap aligned with business objectives." },
      { step: "03", title: "AI-Assisted Research & Planning", description: "We use AI tools for research, analysis, and content opportunity mapping." },
      { step: "04", title: "Human-Led Content Creation", description: "Specialists refine and align every piece with your brand voice." },
      { step: "05", title: "Optimization & Publishing", description: "Content is structured for search visibility, readability, and engagement." },
      { step: "06", title: "Performance Analysis", description: "We monitor results and improve strategy based on live performance data." },
    ],
    whyTitle: "Why choose Anti-Agency",
    whyPoints: [
      { title: "Human creativity + AI efficiency", description: "We combine strategic thinking with intelligent tools to improve output, not dilute it." },
      { title: "Brand-first content creation", description: "Every piece reflects your identity, voice, and positioning." },
      { title: "SEO, GEO & AI search expertise", description: "We build for both today's search engines and tomorrow's discovery systems." },
      { title: "Scalable content systems", description: "The goal is consistent, high-quality content without sacrificing control." },
    ],
    industriesTitle: "Industries we serve",
    industries: [
      "Startups",
      "SaaS Companies",
      "Professional Services",
      "Coaches & Consultants",
      "Healthcare Organizations",
      "Educational Institutions",
      "eCommerce Brands",
      "Technology Companies",
      "Real Estate Businesses",
      "Enterprise Organizations",
    ],
    faqs: [
      {
        question: "Is AI writing all of the content?",
        answer: "No. AI supports research, planning, and efficiency, while our team ensures quality, creativity, and brand alignment.",
      },
      {
        question: "Will AI-generated content hurt SEO?",
        answer: "Not when implemented correctly. We focus on valuable, original, and human-refined content that follows best practices.",
      },
      {
        question: "What is GEO?",
        answer: "Generative Engine Optimization improves visibility within AI-powered search experiences and generative platforms.",
      },
      {
        question: "Can AI content match my brand voice?",
        answer: "Yes. We develop brand-specific content frameworks to maintain consistency and authenticity.",
      },
      {
        question: "Do you provide ongoing content management?",
        answer: "Yes. We can support strategy, creation, optimization, publishing, and performance monitoring on an ongoing basis.",
      },
    ],
    closingTitle: "Build a future-ready content ecosystem.",
    closingText:
      "The future belongs to brands that can create, optimize, and scale content intelligently without losing clarity or trust.",
    closingCta: "Ready to transform your content strategy? Let’s build a smarter content ecosystem together.",
  },
];

export const servicePageMap = Object.fromEntries(
  servicePages.map((page) => [page.slug, page]),
) as Record<string, ServicePageData>;
