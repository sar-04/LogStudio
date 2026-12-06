export interface PodcastEpisode {
  id: string;
  numberUr: string;
  numberEn: string;
  duration: string;
  seriesUr: string;
  seriesEn: string;
  titleUr: string;
  titleEn: string;
  guestUr: string;
  guestEn: string;
  summaryUr: string;
  summaryEn: string;
  thumbnail: string;
  /** Optional 11-char YouTube video ID to switch the stage to a live embed (e.g. "dQw4w9WgXcQ") */
  youtubeVideoId?: string;
  youtubeUrl: string;
  publishedUr: string;
  publishedEn: string;
}

export interface YouTubeChannelCard {
  id: string;
  numberUr: string;
  numberEn: string;
  badgeUr: string;
  badgeEn: string;
  titleUr: string;
  titleEn: string;
  cadenceUr: string;
  cadenceEn: string;
  summaryUr: string;
  summaryEn: string;
  thumbnail: string;
  url: string;
}

export interface SocialHubItem {
  id: string;
  platformEn: string;
  platformUr: string;
  handle: string;
  formatUr: string;
  formatEn: string;
  descriptionUr: string;
  descriptionEn: string;
  ctaUr: string;
  ctaEn: string;
  url: string;
  accent: 'cyan' | 'blue' | 'navy';
}

export const STUDIO_STATS = [
  {
    numberUr: '1986',
    numberEn: '1986',
    labelUr: 'چالیس سالہ صحافتی میراث کا آغاز',
    labelEn: 'Four-Decade Editorial Heritage',
  },
  {
    numberUr: '۰۸',
    numberEn: '08',
    labelUr: 'تخلیقی، دستاویزی و اے آئی شعبہ جات',
    labelEn: 'Media, Documentary & AI Divisions',
  },
  {
    numberUr: '۰۶',
    numberEn: '06',
    labelUr: 'سوشل میڈیا و براڈکاسٹ پلیٹ فارمز',
    labelEn: 'Connected Digital & Social Platforms',
  },
] as const;

/**
 * Swap `youtubeVideoId`, `youtubeUrl`, or social URLs below whenever official channels go live.
 */
export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: 'ep-04-parliament-accountability',
    numberUr: 'قسط ۰۴',
    numberEn: 'EPISODE 04',
    duration: '46:18',
    seriesUr: 'لوگ مکالمہ پوڈکاسٹ',
    seriesEn: 'Log Dialogue Podcast',
    titleUr: 'چالیس سالہ صحافت، عوامی کٹہرا اور ڈیجیٹل تحقیق کا نیا دور',
    titleEn: 'Four Decades of Journalism: From Awami Kathehra to Digital Investigation',
    guestUr: 'طارق عثمانی (ایڈیٹر انچیف) اور اسلام آباد تحقیقاتی پینل',
    guestEn: 'Tariq Usmani (Editor-in-Chief) with the Islamabad Investigative Panel',
    summaryUr:
      'ایڈیٹر انچیف طارق عثمانی کے ساتھ خصوصی نشست میں روزنامہ خبریں، روزنامہ دیہات اور جناح انٹیلیجنس کے تجربات سے لے کر لوگ سٹوڈیو میں ڈیجیٹل تحقیقاتی صحافت کے نئے اصولوں پر بے لاگ گفتگو۔',
    summaryEn:
      'Editor-in-Chief Tariq Usmani reflects on forty years of investigative newsrooms—from Daily Khabrain and Pakistan’s first agro-daily Dehaat to building evidence-led digital broadcasting in Islamabad.',
    thumbnail: '/images/news/news_broadcast_room.jpg',
    youtubeUrl: 'https://www.youtube.com/@LogStudioPK',
    publishedUr: 'نومبر 2026 · اسلام آباد سٹوڈیو',
    publishedEn: 'November 2026 · Islamabad Studio',
  },
  {
    id: 'ep-03-climate-water-security',
    numberUr: 'قسط ۰۳',
    numberEn: 'EPISODE 03',
    duration: '38:42',
    seriesUr: 'فطرت، پانی اور زراعت',
    seriesEn: 'Climate, Water & Agriculture',
    titleUr: 'پاکستان کا آبی بحران، جنگلات کا تحفظ اور کسان کی معیشت',
    titleEn: 'Pakistan’s Water Security, Forest Protection & the Farming Economy',
    guestUr: 'آبی پالیسی ماہرین و زرعی تحقیق کار',
    guestEn: 'Hydrology Policy Fellows & Agricultural Researchers',
    summaryUr:
      'پنجاب اور سندھ کے بیراجوں میں موسمیاتی تبدیلی کے اثرات، خشک سالی، فصلوں کے تحفظ اور زرعی صحافت کے کردار پر زمینی حقائق کے ساتھ تفصیلی پوڈکاسٹ گفتگو۔',
    summaryEn:
      'Field data and candid discussion on shifting river flows across national barrages, deforestation, climate resilience, and why agricultural reporting remains vital to public policy.',
    thumbnail: '/images/news/news_punjab_barrage_water.jpg',
    youtubeUrl: 'https://www.youtube.com/@LogStudioPK',
    publishedUr: 'نومبر 2026 · ماحولیاتی ڈیسک',
    publishedEn: 'November 2026 · Climate Desk',
  },
  {
    id: 'ep-02-youth-ai-creative-media',
    numberUr: 'قسط ۰۲',
    numberEn: 'EPISODE 02',
    duration: '41:10',
    seriesUr: 'مستقبلِ میڈیا و اے آئی',
    seriesEn: 'Future Media & AI Studio',
    titleUr: 'اے آئی اصلاحی سیریلز، ثقافتی فلمیں اور یونیورسٹی طلبہ کی تربیت',
    titleEn: 'AI Cultural Films, Ethical Storytelling & Training University Journalists',
    guestUr: 'لوگ سٹوڈیو پروڈکشن ہیڈز اور ماس کمیونیکیشن اساتذہ',
    guestEn: 'Log Studio Production Directors & Mass Communication Faculty',
    summaryUr:
      'مصنوعی ذہانت کے تخلیقی استعمال سے معاشرتی اصلاح کے ڈرامے، پاکستانی ثقافت کی عالمی عکاسی اور ملک بھر کی یونیورسٹیوں کے طلبہ کے لیے عملی تربیت گاہ کے ماڈل کا جائزہ۔',
    summaryEn:
      'Inside Log Studio’s roadmap for pairing artificial intelligence with cultural cinema and training Pakistani university mass-communication students in live studio production.',
    thumbnail: '/images/news/news_lahore_youth_tech.jpg',
    youtubeUrl: 'https://www.youtube.com/@LogStudioPK',
    publishedUr: 'اکتوبر 2026 · سٹوڈیو پروڈکشن',
    publishedEn: 'October 2026 · Studio Production',
  },
  {
    id: 'ep-01-global-image-pakistan',
    numberUr: 'قسط ۰۱',
    numberEn: 'EPISODE 01',
    duration: '52:05',
    seriesUr: 'عالمی رابطہ و ثقافت',
    seriesEn: 'Pakistan & Global Connectivity',
    titleUr: 'گلوبل ولیج میں پاکستان کا مثبت تشخص، سیاحت اور سمندر پار پاکستانی',
    titleEn: 'Projecting Pakistan’s Culture, Tourism & Global Diaspora Voice',
    guestUr: 'سفارتی مبصرین و دستاویزی فلم ساز',
    guestEn: 'Documentary Filmmakers & Diplomatic Analysts',
    summaryUr:
      'لوگ سٹوڈیو اور لوگ ڈیجیٹل کے افتتاحی مکالمے میں پاکستان کی تہذیب، سیاحتی مقامات اور بیرونِ ملک مقیم پاکستانیوں کو مستند ڈیجیٹل کہانیوں سے جوڑنے کے وژن پر گفتگو۔',
    summaryEn:
      'The inaugural conversation exploring how documentary filmmaking and credible digital media bridge Pakistan’s cultural heritage with overseas communities worldwide.',
    thumbnail: '/images/news/news_parliament_islamabad.jpg',
    youtubeUrl: 'https://www.youtube.com/@LogStudioPK',
    publishedUr: 'اکتوبر 2026 · افتتاحی مکالمہ',
    publishedEn: 'October 2026 · Inaugural Dialogue',
  },
];

export const YOUTUBE_SHOWS: YouTubeChannelCard[] = [
  {
    id: 'yt-log-studio-flagship',
    numberUr: '۰۱',
    numberEn: '01',
    badgeUr: 'مرکزی یوٹیوب چینل',
    badgeEn: 'FLAGSHIP CHANNEL',
    titleUr: 'لوگ سٹوڈیو آفیشل (@LogStudioPK)',
    titleEn: 'Log Studio Official (@LogStudioPK)',
    cadenceUr: 'ہفتہ وار ٹاک شوز و سٹوڈیو بریفنگ',
    cadenceEn: 'Weekly Talk Shows & Studio Briefings',
    summaryUr:
      'البابر سنٹر اسلام آباد سٹوڈیوز سے حالاتِ حاضرہ کے پینلز، خصوصی انٹرویوز اور تحقیقاتی رپورٹس کی ویڈیو پیشکش۔',
    summaryEn:
      'Current-affairs panels, exclusive policymaker interviews, and investigative video dispatches recorded at our F-8 Markaz Islamabad studio.',
    thumbnail: '/images/news/news_broadcast_room.jpg',
    url: 'https://www.youtube.com/@LogStudioPK',
  },
  {
    id: 'yt-log-podcasts',
    numberUr: '۰۲',
    numberEn: '02',
    badgeUr: 'پوڈکاسٹ سیریز',
    badgeEn: 'PODCAST NETWORK',
    titleUr: 'لوگ پوڈکاسٹس (بے لاگ مکالمہ)',
    titleEn: 'Log Podcasts (Long-Form Conversations)',
    cadenceUr: 'مکمل طویل گفتگو · 4K ملٹی کیم',
    cadenceEn: 'Full Multi-Cam Audio & Video Sessions',
    summaryUr:
      'سیاسی قیادت، ماہرینِ معیشت، ماحولیات، فنکاروں اور دانشوروں کے ساتھ سنسنی خیزی سے پاک سنجیدہ مکالمے۔',
    summaryEn:
      'Unhurried studio dialogues with political voices, economists, climate scientists, artists, and public intellectuals.',
    thumbnail: '/images/news/news_diplomacy_summit.jpg',
    url: 'https://www.youtube.com/@LogStudioPK',
  },
  {
    id: 'yt-log-documentaries',
    numberUr: '۰۳',
    numberEn: '03',
    badgeUr: 'دستاویزی سنیما',
    badgeEn: 'DOCUMENTARIES',
    titleUr: 'لوگ ڈاکومینٹریز: ثقافت، زراعت و ماحولیات',
    titleEn: 'Log Documentaries: Heritage, Climate & Farming',
    cadenceUr: 'خصوصی بصری فیچرز',
    cadenceEn: 'Investigative & Cultural Features',
    summaryUr:
      'پاکستان کے خوبصورت کلچر، صدیوں پرانی تہذیب، سیاحت، موسمیاتی تبدیلی اور زراعت پر عالمی معیار کی دستاویزی فلمیں۔',
    summaryEn:
      'Visual documentaries showcasing Pakistan’s centuries-old culture, tourism landscapes, farming heartland, and environmental challenges.',
    thumbnail: '/images/founders/about_islamabad_margalla.jpg',
    url: 'https://www.youtube.com/@LogStudioPK',
  },
  {
    id: 'yt-ai-cultural-films',
    numberUr: '۰۴',
    numberEn: '04',
    badgeUr: 'اے آئی تخلیقات',
    badgeEn: 'AI & CULTURAL CINEMA',
    titleUr: 'اے آئی اصلاحی سیریلز، ڈرامے و ثقافتی فلمیں',
    titleEn: 'AI Reformative Serials, Dramas & Cultural Films',
    cadenceUr: 'جدید اے آئی سٹوڈیو لیب',
    cadenceEn: 'Creative AI Studio Productions',
    summaryUr:
      'جدید مصنوعی ذہانت کی مدد سے معاشرتی اصلاح، اخلاقی اقدار، عوامی آگاہی اور پاکستانی روایات پر مبنی منفرد سیریلز اور فلمیں۔',
    summaryEn:
      'Responsible deployment of generative AI to craft socially reformative serials, civic-awareness dramas, and heritage films.',
    thumbnail: '/images/founders/about_islamabad_newsroom.jpg',
    url: 'https://www.youtube.com/@LogStudioPK',
  },
];

export const SOCIAL_HUB: SocialHubItem[] = [
  {
    id: 'youtube',
    platformEn: 'YouTube',
    platformUr: 'یوٹیوب',
    handle: '@LogStudioPK',
    formatUr: 'پوڈکاسٹس، ٹاک شوز اور دستاویزی فلمیں',
    formatEn: 'Podcasts, Talk Shows & Documentaries',
    descriptionUr:
      'مکمل 4K پوڈکاسٹس، خصوصی انٹرویوز، اے آئی ثقافتی فلمیں اور تحقیقاتی دستاویزی سیریز کے لیے سبسکرائب کریں۔',
    descriptionEn:
      'Watch full multi-camera podcasts, investigative video features, studio debates, and AI cultural films.',
    ctaUr: 'چینل سبسکرائب کریں',
    ctaEn: 'Subscribe on YouTube',
    url: 'https://www.youtube.com/@LogStudioPK',
    accent: 'cyan',
  },
  {
    id: 'whatsapp',
    platformEn: 'WhatsApp Channel',
    platformUr: 'واٹس ایپ چینل',
    handle: 'Log Studio Official',
    formatUr: 'براہِ راست ویڈیو کلپس و اہم اپ ڈیٹس',
    formatEn: 'Direct Episode Drops & News Links',
    descriptionUr:
      'نئی پوڈکاسٹ اقساط، لوگ ڈیجیٹل کی اہم رپورٹس اور یونیورسٹی انٹرن شپ اعلانات براہِ راست فون پر حاصل کریں۔',
    descriptionEn:
      'Receive new podcast releases, top Log Digital dispatches, and university academy announcements directly on mobile.',
    ctaUr: 'چینل فالو کریں',
    ctaEn: 'Follow WhatsApp Channel',
    url: 'https://whatsapp.com/channel/0029VaLogStudioPK',
    accent: 'blue',
  },
  {
    id: 'x',
    platformEn: 'X (Twitter)',
    platformUr: 'ایکس (ٹویٹر)',
    handle: '@LogStudioPK',
    formatUr: 'تحقیقاتی تھریڈز و پالیسی مباحث',
    formatEn: 'Investigative Threads & Live Debates',
    descriptionUr:
      'طارق عثمانی اور اسلام آباد سٹوڈیو ٹیم کے فوری تجزیے، پوڈکاسٹ اقتباسات اور عوامی پالیسی تھریڈز۔',
    descriptionEn:
      'Real-time commentary, policy threads, documentary clips, and direct newsroom conversations from Islamabad.',
    ctaUr: 'ایکس پر فالو کریں',
    ctaEn: 'Follow on X',
    url: 'https://x.com/LogStudioPK',
    accent: 'navy',
  },
  {
    id: 'facebook',
    platformEn: 'Facebook',
    platformUr: 'فیس بک',
    handle: 'fb.com/LogStudioPK',
    formatUr: 'عوامی پروگرامز اور لائیو نشستیں',
    formatEn: 'Full Video Shows & Community',
    descriptionUr:
      'لائیو مباحثے، سماجی و زرعی رپورٹس اور عوامی مسائل پر مکالمے میں براہِ راست شرکت کریں۔',
    descriptionEn:
      'Join live broadcasts, civic-accountability clips, and full-length Urdu and English studio programs.',
    ctaUr: 'پیج لائیک کریں',
    ctaEn: 'Visit Facebook Page',
    url: 'https://www.facebook.com/LogStudioPK',
    accent: 'blue',
  },
  {
    id: 'instagram',
    platformEn: 'Instagram',
    platformUr: 'انسٹاگرام',
    handle: '@LogStudioPK',
    formatUr: 'ریلز، ثقافتی جھلکیاں اور انفوگرافکس',
    formatEn: 'Reels, Heritage & Infographics',
    descriptionUr:
      'پاکستان کے مثبت تشخص، سیاحت، ثقافت اور ڈیجیٹل صحافت کے بصری کارڈز اور مختصر ویڈیو ریلز۔',
    descriptionEn:
      'Curated reels, editorial infographics, studio behind-the-scenes frames, and Pakistani cultural highlights.',
    ctaUr: 'انسٹاگرام دیکھیں',
    ctaEn: 'Follow on Instagram',
    url: 'https://www.instagram.com/LogStudioPK',
    accent: 'cyan',
  },
  {
    id: 'tiktok',
    platformEn: 'TikTok',
    platformUr: 'ٹک ٹاک',
    handle: '@LogStudioPK',
    formatUr: 'نوجوان نسل کے لیے تیز رفتار بصری کہانیاں',
    formatEn: 'Short Explainers & Youth Reels',
    descriptionUr:
      'یونیورسٹی طلبہ اور نوجوان قارئین کے لیے دو منٹ کی تحقیقاتی ریلز، ماحولیاتی آگاہی اور سٹوڈیو کلپس۔',
    descriptionEn:
      'Crisp vertical explainers, student newsroom dispatches, climate visuals, and podcast highlights for mobile audiences.',
    ctaUr: 'ٹک ٹاک پر دیکھیں',
    ctaEn: 'Watch on TikTok',
    url: 'https://www.tiktok.com/@LogStudioPK',
    accent: 'navy',
  },
];
