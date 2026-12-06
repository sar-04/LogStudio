export type Lang = 'ur' | 'en';

export type DeskSlug = 'pakistan' | 'economy' | 'world' | 'society' | 'opinion';

export type FounderSlug = 'malik-nadeem-ashiq-awan' | 'tariq-usmani';

export type AuthorSlug = FounderSlug | 'log-studio-desk';

export interface DeskInfo {
  slug: DeskSlug;
  nameUr: string;
  nameEn: string;
  descriptionUr: string;
  descriptionEn: string;
  leadEditorUr: string;
  leadEditorEn: string;
}

export interface FounderMilestone {
  year: string;
  yearEn: string;
  outletUr: string;
  outletEn: string;
  detailUr: string;
  detailEn: string;
}

export interface AuthorInfo {
  slug: AuthorSlug;
  isFounder: boolean;
  nameUr: string;
  nameEn: string;
  roleUr: string;
  roleEn: string;
  credentialUr: string;
  credentialEn: string;
  portrait: string;
  portraitIsPlaceholder: boolean;
  xHandle: string;
  xUrl: string;
  achievementsUr: string[];
  achievementsEn: string[];
  bioUr: string;
  bioEn: string;
  quoteUr: string;
  quoteEn: string;
  milestones?: FounderMilestone[];
}

export type FounderInfo = AuthorInfo & {
  slug: FounderSlug;
  isFounder: true;
};

export interface EditorialPriority {
  numberUr: string;
  numberEn: string;
  titleUr: string;
  titleEn: string;
  summaryUr: string;
  summaryEn: string;
  tagUr: string;
  tagEn: string;
}

export interface TrainingAcademyInfo {
  badgeUr: string;
  badgeEn: string;
  titleUr: string;
  titleEn: string;
  summaryUr: string;
  summaryEn: string;
  tracksUr: string[];
  tracksEn: string[];
}

export interface MediaDivision {
  id: string;
  numberUr: string;
  numberEn: string;
  tagUr: string;
  tagEn: string;
  titleUr: string;
  titleEn: string;
  summaryUr: string;
  summaryEn: string;
}

export interface CharterPillar {
  number: string;
  numberEn: string;
  titleUr: string;
  titleEn: string;
  summaryUr: string;
  summaryEn: string;
}

export const SITE = {
  nameUr: 'لوگ سٹوڈیو',
  fullNameUr: 'لوگ سٹوڈیو اور لوگ ڈیجیٹل',
  nameEn: 'Log Studio',
  fullNameEn: 'Log Studio & Log Digital',
  name: 'لوگ سٹوڈیو',
  hqUr: 'البابر سنٹر، ایف ایٹ مرکز، اسلام آباد',
  hqEn: 'Al-Babar Centre, F-8 Markaz, Islamabad',
  cityUr: 'اسلام آباد',
  cityEn: 'Islamabad',
  newsPortalUrl: 'https://logdigital-xi.vercel.app',
  newsPortalUrlEn: 'https://logdigital-xi.vercel.app/en',
  taglineUr: 'جدید صحافت، تحقیق، پوڈکاسٹس اور ڈیجیٹل میڈیا پروڈکشن ہاؤس — اسلام آباد',
  taglineEn:
    'Media House, Podcasts, Documentaries & AI Cultural Production — Islamabad',
  shortThesisUr:
    'لوگ سٹوڈیو اور لوگ ڈیجیٹل، البابر سنٹر ایف ایٹ مرکز اسلام آباد میں قائم ایک جدید ملٹی میڈیا اور نیوز نیٹ ورک ہے، جو منیجنگ ڈائریکٹر ملک ندیم عاشق اعوان کی انتظامی قیادت اور ہفت روزہ "لوگ" کے ایڈیٹر انچیف طارق عثمانی کے چالیس سالہ صحافتی ویژن کے تحت معیاری، غیر جانبدار اور تحقیقاتی صحافت پیش کرتا ہے۔',
  shortThesisEn:
    'Log Studio & Log Digital is a modern multimedia and news network headquartered at Al-Babar Centre, F-8 Markaz, Islamabad. Under Managing Director Malik Nadeem Ashiq Awan and Editor-in-Chief Tariq Usmani (Editor-in-Chief of Weekly Log), it brings together investigative journalism, studio broadcasting, documentaries, and AI cultural production.',
  pledgeUr:
    'لوگ سٹوڈیو اور لوگ ڈیجیٹل کا عزم ہے کہ وہ جدید ٹیکنالوجی، اے آئی تخلیقات، تحقیق، نوجوان نسل کی تربیت، پاکستانی ثقافت کے فروغ اور ذمہ دارانہ صحافت کے ذریعے عوام کی حقیقی آواز بنے اور ڈیجیٹل میڈیا کی دنیا میں پاکستان کو دنیا بھر سے جوڑتے ہوئے معیار اور اعتبار کی ایک نئی تاریخ رقم کرے۔',
  pledgeEn:
    'Log Studio & Log Digital is committed to becoming the true voice of the public through modern technology, creative AI productions, deep investigation, youth training, the promotion of Pakistani culture, and responsible journalism—connecting Pakistan with the global digital world while setting a new benchmark for quality and credibility.',
  editorialEmail: 'desk@logstudio.pk',
  foundedYear: 2026,
  whatsappUrl: 'https://whatsapp.com/channel/0029VaLogStudioPK',
  youtubeUrl: 'https://www.youtube.com/@LogStudioPK',
  xUrl: 'https://x.com/LogStudioPK',
  xHandle: '@LogStudioPK',
  facebookUrl: 'https://www.facebook.com/LogStudioPK',
  instagramUrl: 'https://www.instagram.com/LogStudioPK',
  tiktokUrl: 'https://www.tiktok.com/@LogStudioPK',
} as const;

export const DESKS: DeskInfo[] = [
  {
    slug: 'pakistan',
    nameUr: 'پاکستان',
    nameEn: 'Pakistan',
    descriptionUr:
      'وفاقی و علاقائی سیاست، پارلیمان، جمہوری اقدار، عوامی نمائندوں کی کارکردگی اور ریاستی اداروں پر مستند و غیر جانبدار رپورٹنگ۔',
    descriptionEn:
      'Independent, verified reporting on national and regional politics, parliament, democratic governance, and public accountability across Pakistan.',
    leadEditorUr: 'طارق عثمانی',
    leadEditorEn: 'Tariq Usmani',
  },
  {
    slug: 'economy',
    nameUr: 'معیشت',
    nameEn: 'Economy',
    descriptionUr:
      'قومی بجٹ، آئی ایم ایف پروگرام، تجارت، توانائی، زراعت اور مالیاتی منڈیوں کے عوامی اثرات پر اعداد و شمار پر مبنی تجزیہ۔',
    descriptionEn:
      'Data-backed analysis of the national budget, IMF reviews, trade, energy policy, agriculture, and financial markets affecting everyday citizens.',
    leadEditorUr: 'لوگ سٹوڈیو ڈیسک',
    leadEditorEn: 'Log Studio Desk',
  },
  {
    slug: 'world',
    nameUr: 'دنیا',
    nameEn: 'World',
    descriptionUr:
      'عالمی سفارت کاری، مشرقِ وسطیٰ، جنوبی ایشیا، عالمی طاقتوں کی صف بندی اور بیرونِ ملک پاکستانیوں سے جڑے اہم بین الاقوامی امور۔',
    descriptionEn:
      'Coverage of global diplomacy, the Middle East, South Asia, shifting international alliances, and developments connecting Pakistan to the world.',
    leadEditorUr: 'طارق عثمانی',
    leadEditorEn: 'Tariq Usmani',
  },
  {
    slug: 'society',
    nameUr: 'معاشرہ و ثقافت',
    nameEn: 'Society & Culture',
    descriptionUr:
      'پاکستان کا مثبت تشخص، تہذیب و ثقافت، سیاحت، ماحولیاتی تبدیلی، تعلیم، صحت، زراعت اور نوجوانوں کے مسائل پر خصوصی رپورٹس۔',
    descriptionEn:
      'Reporting on Pakistan’s cultural heritage, tourism, climate and environmental challenges, education, health, agriculture, and youth innovation.',
    leadEditorUr: 'لوگ سٹوڈیو ڈیسک',
    leadEditorEn: 'Log Studio Desk',
  },
  {
    slug: 'opinion',
    nameUr: 'رائے و تجزیہ',
    nameEn: 'Opinion & Analysis',
    descriptionUr:
      'سنجیدہ کالم، تحقیقاتی تبصرے، میڈیا و ڈیجیٹل دور کے مباحث اور قومی و سماجی مسائل پر مدلل ادارتی تحریریں۔',
    descriptionEn:
      'Measured columns, investigative commentary, and analytical essays from senior journalists and policy voices on public affairs.',
    leadEditorUr: 'طارق عثمانی',
    leadEditorEn: 'Tariq Usmani',
  },
];

export const FOUNDERS: FounderInfo[] = [
  {
    slug: 'malik-nadeem-ashiq-awan',
    isFounder: true,
    nameUr: 'ملک ندیم عاشق اعوان',
    nameEn: 'Malik Nadeem Ashiq Awan',
    roleUr: 'منیجنگ ڈائریکٹر',
    roleEn: 'Managing Director',
    credentialUr: 'ممتاز سیاسی و سماجی شخصیت · وزیرِ اعلیٰ پنجاب کے سابق مشیر',
    credentialEn: 'Prominent Political & Social Figure · Former Advisor to Chief Minister Punjab',
    portrait: '/images/founders/malik-nadeem-ashiq-awan.jpg',
    portraitIsPlaceholder: false,
    xHandle: '@LogStudioPK',
    xUrl: 'https://x.com/LogStudioPK',
    achievementsUr: [
      'وزیرِ اعلیٰ پنجاب کے سابق مشیر کی حیثیت سے حکومتی و انتظامی معاملات چلانے کا وسیع تجربہ',
      'ملکی سیاست میں مثبت، تعمیری اور باوقار کردار اور عوامی فلاح کے منصوبوں کی سرپرستی',
      'البابر سنٹر، ایف ایٹ مرکز اسلام آباد میں اسٹیٹ آف دی آرٹ لوگ سٹوڈیو اور لوگ ڈیجیٹل کے جدید میڈیا ہاؤس کا قیام',
      'صحافیوں، فلم سازوں، اینکرز اور ڈیجیٹل ماہرین کو جدید خطوط پر استوار ایک مضبوط پیشہ ورانہ پلیٹ فارم کی فراہمی',
    ],
    achievementsEn: [
      'Extensive governmental and administrative leadership experience as Former Advisor to the Chief Minister of Punjab',
      'Respected for a constructive, dignified, and public-welfare-oriented role in national politics and society',
      'Spearheading the establishment of Log Studio & Log Digital at Al-Babar Centre, F-8 Markaz, Islamabad',
      'Building institutional infrastructure uniting veteran journalists, producers, filmmakers, and digital specialists',
    ],
    bioUr:
      'لوگ سٹوڈیو اور لوگ ڈیجیٹل کی انتظامی باگ ڈور ممتاز سیاسی و سماجی شخصیت ملک ندیم عاشق اعوان (منیجنگ ڈائریکٹر) کے پاس ہے، جو وزیرِ اعلیٰ پنجاب کے سابق مشیر بھی رہ چکے ہیں۔ ملک ندیم عاشق اعوان کو حکومتی و انتظامی معاملات چلانے کا وسیع تجربہ حاصل ہے اور وہ ملکی سیاست میں ایک انتہائی مثبت، تعمیری اور باوقار کردار کے حوالے سے جانے جاتے ہیں۔ ان کی دور اندیشی، عوامی فلاح کا جذبہ اور بہترین انتظامی بصیرت لوگ سٹوڈیو اور لوگ ڈیجیٹل کو جدید خطوط پر استوار کرنے اور ملک کا صفِ اول کا ڈیجیٹل میڈیا ہاؤس بنانے میں کلیدی کردار ادا کر رہی ہے۔',
    bioEn:
      'Administrative leadership of Log Studio & Log Digital rests with prominent political and social figure Malik Nadeem Ashiq Awan (Managing Director), who has previously served as Advisor to the Chief Minister of Punjab. With extensive experience in governance and public administration, he is widely respected for his positive, constructive, and dignified role in national politics. His foresight, dedication to public welfare, and institutional acumen are central to building Log Studio & Log Digital into a premier modern digital media house.',
    quoteUr:
      'جدید میڈیا کا اصل معیار مضبوط ادارہ سازی، عوامی فلاح کے جذبے اور ذمہ دارانہ پیشہ ورانہ قیادت سے قائم ہوتا ہے۔',
    quoteEn:
      'Credible modern media is built on strong institutional governance, public welfare, and principled leadership.',
  },
  {
    slug: 'tariq-usmani',
    isFounder: true,
    nameUr: 'طارق عثمانی',
    nameEn: 'Tariq Usmani',
    roleUr: 'ایڈیٹر انچیف',
    roleEn: 'Editor-in-Chief',
    credentialUr: 'ایڈیٹر انچیف ہفت روزہ "لوگ" · چالیس سالہ صحافتی تجربہ (1986 سے)',
    credentialEn: 'Editor-in-Chief, Weekly Log · Four Decades of Journalism (Since 1986)',
    portrait: '/images/founders/tariq-usmani.jpg',
    portraitIsPlaceholder: false,
    xHandle: '@LogStudioPK',
    xUrl: 'https://x.com/LogStudioPK',
    achievementsUr: [
      '1986 میں روزنامہ حیدر سے صحافت کا آغاز اور چار دہائیوں پر محیط غیر معمولی ادارتی و رپورٹنگ کیریئر',
      'روزنامہ خبریں کو "جہاں ظلم وہاں خبریں" کا تاریخی سلوگن، روزنامہ پاکستان میں "عوامی کٹہرا" اور روزنامہ الاخبار میں "پرسانِ حال" کا اجرا',
      'پاکستان کا پہلا ایگرو نیوز پیپر "روزنامہ دیہات" شروع کر کے زرعی صحافت اور کسانوں کی آواز کو منفرد شناخت دی',
      'روزنامہ اوصاف میں کرائم تحقیقاتی صحافت، روزنامہ جناح میں بطور چیف رپورٹر "جناح انٹیلیجنس" اور روزنامہ آج کل و ہفت روزہ "لوگ" کی ادارتی قیادت',
    ],
    achievementsEn: [
      'Four-decade journalism career launched in 1986 at Daily Haider, pioneering trailblazing formats across Pakistan’s major dailies',
      'Coined Daily Khabrain’s historic slogan "Jahan Zulm Wahan Khabrain" and launched "Awami Kathehra" (Daily Pakistan) and "Pursan-e-Haal" (Daily Al-Akhbar)',
      'Founded and edited Pakistan’s first agro-newspaper, Daily Dehaat, championing agricultural journalism and farmers’ rights',
      'Led investigative crime reporting at Daily Ausaf, headed "Jinnah Intelligence" as Chief Reporter at Daily Jinnah, edited Daily Aaj Kal, and serves as Editor-in-Chief of Weekly Log',
    ],
    bioUr:
      'ادارتی شعبے کی قیادت ملک کے مایہ ناز اور سینئر صحافی طارق عثمانی بطور ایڈیٹر انچیف کر رہے ہیں، جو معروف ہفت روزہ "لوگ" کے بھی ایڈیٹر انچیف ہیں۔ طارق عثمانی کا شمار پاکستان کی صحافتی تاریخ کے ان چند نامور صحافیوں میں ہوتا ہے جنہوں نے ہمیشہ روایت سے ہٹ کر نئے رجحانات متعارف کروائے۔ 1986 میں روزنامہ حیدر سے آغاز کے بعد انہوں نے روزنامہ خبریں، روزنامہ پاکستان، روزنامہ الاخبار، روزنامہ دیہات، روزنامہ اوصاف، روزنامہ جناح اور روزنامہ آج کل میں تاریخی نقوش چھوڑے۔ اب لوگ سٹوڈیو اور لوگ ڈیجیٹل کے پلیٹ فارم پر وہ اپنے چالیس سالہ تجربے اور انقلابی آئیڈیاز کے ساتھ تحقیقاتی اور ذمہ دارانہ صحافت کی قیادت کر رہے ہیں۔',
    bioEn:
      'Editorial direction is led by veteran Pakistani journalist Tariq Usmani as Editor-in-Chief, who also serves as Editor-in-Chief of the renowned Weekly Log. Starting his career at Daily Haider in 1986, he reshaped public-interest journalism across Daily Khabrain, Daily Pakistan, Daily Al-Akhbar, Daily Dehaat (Pakistan’s first agro-newspaper), Daily Ausaf, Daily Jinnah, and Daily Aaj Kal. At Log Studio & Log Digital, he brings 40 years of investigative rigor and creative vision to a dynamic digital newsroom.',
    quoteUr:
      'سچ کی کھوج اور عوامی مسائل کو ایوانِ اقتدار تک پہنچانا ہی اصل صحافت ہے—اب یہی مشن جدید تحقیق اور ڈیجیٹل میڈیا کے ساتھ آگے بڑھے گا۔',
    quoteEn:
      'True journalism uncovers hidden facts and carries the voice of ordinary citizens to the corridors of power—now powered by modern investigation and digital media.',
    milestones: [
      {
        year: '1986',
        yearEn: '1986',
        outletUr: 'روزنامہ حیدر',
        outletEn: 'Daily Haider',
        detailUr: 'شاندار صحافتی سفر کا آغاز اور جلد ہی صحافتی حلقوں میں منفرد پیشہ ورانہ مقام کا حصول۔',
        detailEn:
          'Launched his journalism career and swiftly established a distinctive reputation in national press circles.',
      },
      {
        year: 'عوام کی آواز',
        yearEn: 'Public Voice',
        outletUr: 'روزنامہ خبریں',
        outletEn: 'Daily Khabrain',
        detailUr: '"جہاں ظلم وہاں خبریں" جیسا شہرہ آفاق اور تاریخی عوامی سلوگن متعارف کرایا۔',
        detailEn:
          'Coined the iconic, historic public-interest slogan "Jahan Zulm Wahan Khabrain" ("Where there is injustice, there is Khabrain").',
      },
      {
        year: 'عوامی احتساب',
        yearEn: 'Civic Accountability',
        outletUr: 'روزنامہ پاکستان',
        outletEn: 'Daily Pakistan',
        detailUr: '"عوامی کٹہرا" کے نام سے منفرد سلسلہ شروع کر کے عام آدمی کے مسائل براہِ راست ایوانِ اقتدار تک پہنچائے۔',
        detailEn:
          'Launched "Awami Kathehra" (People’s Court), carrying citizens’ grievances directly to decision-makers.',
      },
      {
        year: 'عوامی خدمت',
        yearEn: 'Public Service',
        outletUr: 'روزنامہ الاخبار',
        outletEn: 'Daily Al-Akhbar',
        detailUr: '"پرسانِ حال" کے عنوان سے عوامی خدمت اور سماجی انصاف کی نئی صحافتی مثال قائم کی۔',
        detailEn:
          'Pioneered the "Pursan-e-Haal" series dedicated to civic accountability and public relief.',
      },
      {
        year: 'زرعی صحافت',
        yearEn: 'Agro-Journalism',
        outletUr: 'روزنامہ دیہات',
        outletEn: 'Daily Dehaat',
        detailUr: 'پاکستان کا پہلا ایگرو نیوز پیپر شروع کیا اور اس کی ادارت کی، کسانوں کے مسائل اور جدید زراعت کو اجاگر کیا۔',
        detailEn:
          'Founded and edited Pakistan’s first agro-newspaper, spotlighting farmers’ rights and modern agriculture.',
      },
      {
        year: 'تحقیقات',
        yearEn: 'Investigations',
        outletUr: 'روزنامہ اوصاف',
        outletEn: 'Daily Ausaf',
        detailUr: 'بطور ایڈیٹر کرائم تحقیقاتی صحافت کو نئی بلندیوں تک پہنچایا۔',
        detailEn:
          'Elevated investigative crime journalism to new standards as Crime Editor.',
      },
      {
        year: 'انٹیلیجنس ڈیسک',
        yearEn: 'Intelligence Desk',
        outletUr: 'روزنامہ جناح',
        outletEn: 'Daily Jinnah',
        detailUr: 'بطور چیف رپورٹر خدمات سرانجام دیتے ہوئے "جناح انٹیلیجنس" کے ذریعے خبر کے پیچھے چھپے حقائق بے نقاب کیے۔',
        detailEn:
          'Served as Chief Reporter and led "Jinnah Intelligence" to uncover the facts behind major stories.',
      },
      {
        year: 'ادارتی قیادت',
        yearEn: 'Editorial Leadership',
        outletUr: 'روزنامہ آج کل',
        outletEn: 'Daily Aaj Kal',
        detailUr: 'بطور ایڈیٹر صحافت کو نئی جہتیں اور تخلیقی ادارتی آئیڈیاز دیے۔',
        detailEn:
          'As Editor, introduced creative newsroom formats and fresh editorial direction.',
      },
      {
        year: '2026',
        yearEn: '2026',
        outletUr: 'ہفت روزہ "لوگ" · لوگ سٹوڈیو اور لوگ ڈیجیٹل',
        outletEn: 'Weekly Log · Log Studio & Log Digital',
        detailUr: 'ایڈیٹر انچیف کی حیثیت سے چالیس سالہ تجربے کے ساتھ تحقیقاتی، دستاویزی اور ڈیجیٹل میڈیا کے نئے عہد کی قیادت۔',
        detailEn:
          'Leading a dynamic newsroom as Editor-in-Chief, uniting four decades of journalism with investigative, documentary, and AI-enabled digital media.',
      },
    ],
  },
];

export const EDITORIAL_DESK_AUTHOR: AuthorInfo = {
  slug: 'log-studio-desk',
  isFounder: false,
  nameUr: 'لوگ سٹوڈیو ڈیسک',
  nameEn: 'Log Studio Desk',
  roleUr: 'مرکزی ادارتی و تحقیقی ڈیسک',
  roleEn: 'Central Editorial & Investigative Desk',
  credentialUr: 'البابر سنٹر، ایف ایٹ مرکز، اسلام آباد — نیوز روم، پروڈیوسرز اور ڈیجیٹل ٹیم',
  credentialEn:
    'Al-Babar Centre, F-8 Markaz, Islamabad — Reporters, Producers & Digital Editors',
  portrait: '/images/founders/about_islamabad_newsroom.jpg',
  portraitIsPlaceholder: false,
  xHandle: '@LogStudioPK',
  xUrl: 'https://x.com/LogStudioPK',
  achievementsUr: [
    'اسلام آباد ہیڈ کوارٹر سے 24/7 مصدقہ اردو اور انگریزی ڈیجیٹل رپورٹس کی تیاری',
    'معیشت، توانائی، ماحولیات، ٹیکنالوجی اور عوامی مسائل پر اعداد و شمار پر مبنی رپورٹس',
    'ایڈیٹر انچیف طارق عثمانی کے ادارتی معیار کے تحت کثیر ذرائع سے خبر کی تصدیق',
    'یونیورسٹی طلبہ اور نوجوان صحافیوں کے ساتھ فیلڈ رپورٹنگ اور فیکٹ چیکنگ ورک فلو',
  ],
  achievementsEn: [
    'Producing verified bilingual Urdu and English dispatches from our Islamabad headquarters',
    'Data-led reporting across economy, energy, climate, technology, and civic affairs',
    'Multi-source editorial verification under Editor-in-Chief Tariq Usmani’s standards',
    'Collaborative field reporting and fact-checking workflow training emerging journalists',
  ],
  bioUr:
    'لوگ سٹوڈیو ڈیسک اسلام آباد کے البابر سنٹر، ایف ایٹ مرکز میں قائم مرکزی نیوز روم کے تجربہ کار نامہ نگاروں، سب ایڈیٹرز، ریسرچرز اور ڈیجیٹل پروڈیوسرز کی مشترکہ ادارتی ٹیم ہے، جو معیشت، ماحولیات، سماجی امور اور ٹیکنالوجی پر مستند رپورٹس مرتب کرتی ہے۔',
  bioEn:
    'The Log Studio Desk represents our central Islamabad newsroom team of reporters, researchers, desk editors, and digital producers at Al-Babar Centre, F-8 Markaz, delivering verified coverage across economy, climate, society, and technology.',
  quoteUr:
    'سنسنی خیزی کے بجائے شواہد، سیاق و سباق اور ذمہ دارانہ تحقیق ہی قاری کے اعتماد کی ضمانت ہے۔',
  quoteEn:
    'Evidence, context, and disciplined research—never sensationalism—earn the reader’s trust.',
};

export const AUTHORS: AuthorInfo[] = [...FOUNDERS, EDITORIAL_DESK_AUTHOR];

export const EDITORIAL_PRIORITIES: EditorialPriority[] = [
  {
    numberUr: '۰۱',
    numberEn: '01',
    tagUr: 'عالمی تشخص و ثقافت',
    tagEn: 'Culture & Global Image',
    titleUr: 'پاکستان کا مثبت تشخص، ثقافت اور عالمی رابطہ',
    titleEn: 'Pakistan’s Positive Image, Culture & Global Connectivity',
    summaryUr:
      'پاکستان کے خوبصورت کلچر، صدیوں پرانی تہذیب و ثقافت، سیاحت اور روایات کو ڈیجیٹل ٹیکنالوجی کے ذریعے دنیا بھر سے روشناس کرانا اور عالمی برادری و سمندر پار پاکستانیوں کو وطن سے جوڑنا۔',
    summaryEn:
      'Showcasing Pakistan’s rich heritage, tourism, and living traditions through modern digital storytelling, connecting the global community and overseas Pakistanis with the homeland.',
  },
  {
    numberUr: '۰۲',
    numberEn: '02',
    tagUr: 'جمہوری احتساب',
    tagEn: 'Democratic Accountability',
    titleUr: 'قومی و علاقائی سیاست',
    titleEn: 'National & Regional Politics',
    summaryUr:
      'ملکی سیاسی منظرنامے کا غیر جانبدارانہ تجزیہ، جمہوری اقدار کا فروغ اور پارلیمانی و عوامی نمائندوں کی کارکردگی کا حقائق کی بنیاد پر جائزہ۔',
    summaryEn:
      'Non-partisan analysis of national and regional politics, strengthening democratic values and scrutinizing the performance of elected representatives.',
  },
  {
    numberUr: '۰۳',
    numberEn: '03',
    tagUr: 'موسمیات و فطرت',
    tagEn: 'Environment & Climate',
    titleUr: 'ماحولیاتی مسائل اور موسمیاتی تبدیلی',
    titleEn: 'Environmental Issues & Climate Change',
    summaryUr:
      'موسمیاتی تبدیلی، ماحولیاتی آلودگی، جنگلات کے تحفظ، آبی وسائل اور قدرتی ماحول کی بقا پر خصوصی آگاہی اور گہری تحقیقی رپورٹس۔',
    summaryEn:
      'Special investigative reporting and public awareness on climate change, pollution, forest conservation, water security, and natural resource protection.',
  },
  {
    numberUr: '۰۴',
    numberEn: '04',
    tagUr: 'عوامی ترجیح',
    tagEn: 'Civic & Public Issues',
    titleUr: 'سماجی و عوامی مسائل',
    titleEn: 'Social & Public Issues',
    summaryUr:
      'معاشرتی ناانصافیوں، تعلیم، صحت، زراعت اور عام آدمی کو درپیش روزمرہ مسائل کو مؤثر، مستند اور باوقار انداز میں ایوانِ اقتدار تک پہنچانا۔',
    summaryEn:
      'Carrying everyday public challenges—across social justice, education, healthcare, and agriculture—credibly and effectively to policy corridors.',
  },
];

export const TRAINING_ACADEMY: TrainingAcademyInfo = {
  badgeUr: 'عملی تربیت گاہ',
  badgeEn: 'Practical Training Academy',
  titleUr: 'یونیورسٹی طلبہ اور میڈیا اسٹوڈنٹس کے لیے عملی تربیت گاہ',
  titleEn: 'Practical Training Academy for University & Media Students',
  summaryUr:
    'لوگ سٹوڈیو اور لوگ ڈیجیٹل ملک بھر کی تمام یونیورسٹیوں کے میڈیا اور ماس کمیونیکیشن کے طلبہ اور نئے آنے والے نوجوانوں کے لیے ایک باقاعدہ عملی تربیت گاہ ثابت ہوگا، جہاں سینئر صحافیوں اور ماہرین کی زیر نگرانی انہیں جدید ڈیجیٹل جرنلزم، رپورٹنگ، سٹوڈیو پروڈکشن، اے آئی ٹولز اور فیلڈ ورک کے عملی گر سکھائے جائیں گے تاکہ وہ مستقبل کے چیلنجز کے لیے تیار ہو سکیں۔',
  summaryEn:
    'Log Studio & Log Digital serves as a structured Practical Training Academy for Media and Mass Communication students across Pakistani universities. Under the direct mentorship of veteran journalists and studio specialists, emerging talent learns modern digital journalism, field reporting, studio production, and AI media workflows.',
  tracksUr: [
    'جدید ڈیجیٹل جرنلزم',
    'تحقیقاتی فیلڈ رپورٹنگ',
    'اسٹوڈیو پروڈکشن و نشریات',
    'اے آئی میڈیا ٹولز',
    'انٹرن شپس اور نیوز روم ورکشاپس',
  ],
  tracksEn: [
    'Modern Digital Journalism',
    'Investigative Field Reporting',
    'Studio Production & Broadcast',
    'AI Media Production Tools',
    'University Internships & Workshops',
  ],
};

export const MEDIA_DIVISIONS: MediaDivision[] = [
  {
    id: 'investigative-journalism',
    numberUr: '۰۱',
    numberEn: '01',
    tagUr: 'تحقیق و تفتیش',
    tagEn: 'Investigations',
    titleUr: 'تحقیقاتی صحافت اور خصوصی رپورٹس',
    titleEn: 'Investigative Journalism & Special Reports',
    summaryUr:
      'طارق عثمانی کے ویژن کے مطابق گہری تحقیق پر مبنی اسٹوریز، سچ کی کھوج اور سیاسی، سماجی و ماحولیاتی مسائل پر خصوصی رپورٹس کی تیاری۔',
    summaryEn:
      'Deeply researched stories led by Tariq Usmani’s editorial vision—uncovering verified facts on political, social, and environmental issues.',
  },
  {
    id: 'documentaries',
    numberUr: '۰۲',
    numberEn: '02',
    tagUr: 'دستاویزی سنیما',
    tagEn: 'Documentaries',
    titleUr: 'دستاویزی فلمیں (Documentaries)',
    titleEn: 'Documentary Filmmaking',
    summaryUr:
      'پاکستان کی ثقافت، سیاحت، قومی تاریخ، ماحولیات، معاشرتی مسائل اور زراعت پر مبنی اعلیٰ معیار کی تحقیقی اور بصری دستاویزی فلمیں جو عالمی سطح پر ملک کا مثبت امیج پیش کریں۔',
    summaryEn:
      'High-craft investigative and visual documentaries on Pakistan’s culture, tourism, history, environment, society, and agriculture for global audiences.',
  },
  {
    id: 'ai-cultural-serials',
    numberUr: '۰۳',
    numberEn: '03',
    tagUr: 'اے آئی تخلیقات',
    tagEn: 'AI & Culture',
    titleUr: 'اے آئی (AI) اصلاحی سیریلز، ڈرامے اور ثقافتی فلمیں',
    titleEn: 'AI Reformative Serials, Dramas & Cultural Films',
    summaryUr:
      'جدید مصنوعی ذہانت کی ٹیکنالوجی کو تخلیقی انداز میں بروئے کار لاتے ہوئے معاشرتی اصلاح، اخلاقی اقدار اور عوامی آگاہی پر مبنی منفرد اے آئی سیریلز، ڈرامے اور پاکستانی تہذیب و روایات کی عکاس ثقافتی فلمیں۔',
    summaryEn:
      'Creative deployment of Artificial Intelligence to produce ethical, socially reformative serials and dramas alongside modern AI cultural films reflecting Pakistan’s heritage.',
  },
  {
    id: 'digital-broadcasting',
    numberUr: '۰۴',
    numberEn: '04',
    tagUr: 'اسٹوڈیو نشریات',
    tagEn: 'Broadcasting',
    titleUr: 'ڈیجیٹل براڈکاسٹنگ اور سٹوڈیو پروڈکشن',
    titleEn: 'Digital Broadcasting & Studio Production',
    summaryUr:
      'اسٹیٹ آف دی آرٹ سٹوڈیوز میں حالاتِ حاضرہ کے پروگرامز، سیاسی ٹاک شوز، خصوصی انٹرویوز اور تجزیاتی نشستوں کی ریکارڈنگ اور لائیو نشریات۔',
    summaryEn:
      'State-of-the-art studio recording and live broadcasting of current-affairs programs, political talk shows, exclusive interviews, and analytical panels.',
  },
  {
    id: 'social-media-network',
    numberUr: '۰۵',
    numberEn: '05',
    tagUr: 'سوشل نیٹ ورک',
    tagEn: 'Social Media',
    titleUr: 'سوشل میڈیا نیٹ ورک اور کانٹینٹ کریئشن',
    titleEn: 'Social Media Network & Content Creation',
    summaryUr:
      'یوٹیوب، فیس بک، ایکس (ٹویٹر)، انسٹاگرام اور ٹک ٹاک جیسے مقبول پلیٹ فارمز کے لیے تیز رفتار، مستند اور دلچسپ ویڈیو رپورٹس، ریلز، انفوگرافکس اور ڈیجیٹل اسٹوریز کی تخلیق۔',
    summaryEn:
      'Fast, credible video dispatches, reels, infographics, and native digital stories tailored for YouTube, Facebook, X, Instagram, and TikTok.',
  },
  {
    id: 'podcasts',
    numberUr: '۰۶',
    numberEn: '06',
    tagUr: 'آڈیو و ویڈیو مکالمہ',
    tagEn: 'Podcasts',
    titleUr: 'پوڈکاسٹس (Podcasts)',
    titleEn: 'Long-Form Podcasts',
    summaryUr:
      'ملک کی نامور سیاسی شخصیات، پالیسی سازوں، فنکاروں، ماہرینِ ماحولیات اور دانشوروں کے ساتھ بے لاگ گفتگو پر مبنی جدید پوڈکاسٹ سیریز۔',
    summaryEn:
      'Candid, unhurried podcast conversations featuring political leaders, policymakers, artists, climate experts, and public intellectuals.',
  },
  {
    id: 'digital-journalism-portal',
    numberUr: '۰۷',
    numberEn: '07',
    tagUr: 'نیوز ویب پورٹل',
    tagEn: 'Web Portal',
    titleUr: 'ڈیجیٹل جرنلزم اور ویب پورٹل',
    titleEn: 'Digital Journalism & Web Portal',
    summaryUr:
      'لمحہ بہ لمحہ بدلتی صورتحال سے باخبر رکھنے کے لیے ایک جامع نیوز ویب سائٹ، جہاں بریکنگ نیوز کے ساتھ ساتھ سینئر کالم نگاروں کے تجزیے اور مضامین شائع کیے جاتے ہیں۔',
    summaryEn:
      'A comprehensive bilingual news portal delivering breaking updates alongside analytical columns, investigative features, and policy essays.',
  },
  {
    id: 'internships-consultancy',
    numberUr: '۰۸',
    numberEn: '08',
    tagUr: 'تربیت و مشاورت',
    tagEn: 'Academy & PR',
    titleUr: 'انٹرن شپس اور میڈیا کنسلٹنسی',
    titleEn: 'Internships & Media Consultancy',
    summaryUr:
      'یونیورسٹی طلبہ کے لیے انٹرن شپ پروگرامز اور ورکشاپس کے انعقاد کے ساتھ ساتھ کارپوریٹ سیکٹر کے لیے ڈیجیٹل مارکیٹنگ، پی آر مہمات اور تخلیقی ویڈیو پروڈکشن کی سہولیات۔',
    summaryEn:
      'Structured university internships and workshops paired with corporate digital marketing, strategic PR campaigns, and creative video production services.',
  },
];

export const CHARTER_PILLARS: CharterPillar[] = [
  {
    number: '۰۱',
    numberEn: '01',
    titleUr: 'مکمل ادارتی آزادی و غیر جانبداری',
    titleEn: 'Editorial Independence & Impartiality',
    summaryUr:
      'لوگ سٹوڈیو اور لوگ ڈیجیٹل کسی دباؤ یا جانب داری سے بالاتر ہو کر صرف عوامی مفاد، حقائق اور توازن کی بنیاد پر صحافت کرتے ہیں۔',
    summaryEn:
      'Log Studio & Log Digital report free from partisan or commercial pressure, guided solely by public interest, evidence, and balance.',
  },
  {
    number: '۰۲',
    numberEn: '02',
    titleUr: 'سنسنی خیزی کے بجائے گہری تحقیق',
    titleEn: 'Investigation Over Sensationalism',
    summaryUr:
      'ہم فوری کلک بیٹ اور افواہوں کے بجائے دستاویزی ثبوت، فیلڈ ورک اور کثیر ذرائع سے تصدیق کو اپنی ہر رپورٹ کی بنیاد بناتے ہیں۔',
    summaryEn:
      'We reject sensationalism and unverified rumors in favor of primary documentation, field verification, and multi-source reporting.',
  },
  {
    number: '۰۳',
    numberEn: '03',
    titleUr: 'پاکستان کا مثبت تشخص اور ثقافتی وقار',
    titleEn: 'Positive Cultural Identity & Global Voice',
    summaryUr:
      'پاکستان کی تہذیب، سیاحت، زراعت اور تخلیقی صلاحیتوں کو جدید ڈیجیٹل و اے آئی ذرائع سے عالمی سطح پر باوقار انداز میں اجاگر کرنا۔',
    summaryEn:
      'Presenting Pakistan’s heritage, tourism, agriculture, and creative talent to the global village with dignity through digital and AI media.',
  },
  {
    number: '۰۴',
    numberEn: '04',
    titleUr: 'نوجوان صحافیوں کی تربیت و شفافیت',
    titleEn: 'Youth Mentorship & Public Transparency',
    summaryUr:
      'یونیورسٹی طلبہ کو عملی صحافتی تربیت فراہم کرنا اور کسی بھی خبر میں سہو کی صورت میں برملا اور فوری تصحیح شائع کرنا۔',
    summaryEn:
      'Training the next generation of university media students while maintaining prompt, transparent public corrections whenever errors occur.',
  },
];
