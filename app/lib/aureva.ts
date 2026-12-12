export const aurevaBrand = {
  displayName: 'AURÉVA by FIROSE',
  tagline: 'Be remembered.',
  positioning: 'Affordable premium fragrances.',
  legacySlug: 'ar-perfumes',
  websiteUrl: 'https://arperfumes.in',
} as const;

type AurevaCopy = {
  eyebrow: string;
  description: string;
  storyTitle: string;
  story: string;
  highlightsTitle: string;
  highlights: string[];
  snapshotTitle: string;
  chips: string[];
  snapshot: Array<{ value: string; label: string }>;
  back: string;
  website: string;
  enquiry: string;
};

const aurevaCopy: Record<string, AurevaCopy> = {
  en: {
    eyebrow: 'Affordable premium fragrances',
    description:
      'AURÉVA by FIROSE is the group’s elegant fragrance identity — a considered collection of existing attars and fragrance products designed to make everyday presence memorable.',
    storyTitle: 'Brand Story',
    story:
      'A refined, approachable fragrance direction built around personal presence, thoughtful gifting and a clear promise: Be remembered.',
    highlightsTitle: 'Product Highlights',
    highlights: ['Existing signature attars and fragrance profiles.', 'Gift-ready presentation options.', 'Direct fragrance enquiry support.'],
    snapshotTitle: 'AURÉVA by FIROSE at a Glance',
    chips: ['Signature Attars', 'Fragrance Gifting', 'Direct Enquiries'],
    snapshot: [
      { value: 'Fragrance', label: 'Portfolio Category' },
      { value: 'Gift Sets', label: 'Presentation Focus' },
      { value: 'WhatsApp', label: 'Direct Order Channel' },
      { value: 'Dedicated', label: 'Brand Website' },
    ],
    back: 'Back to all divisions',
    website: 'Visit fragrance website',
    enquiry: 'Business enquiry',
  },
  ta: {
    eyebrow: 'அணுகக்கூடிய பிரீமியம் நறுமணங்கள்',
    description:
      'AURÉVA by FIROSE என்பது குழுமத்தின் நேர்த்தியான நறுமண அடையாளம் — அன்றாடத் தோற்றத்தை நினைவில் நிற்கச் செய்ய வடிவமைக்கப்பட்ட தற்போதைய அத்தர்கள் மற்றும் நறுமணத் தயாரிப்புகளின் கவனமாகத் தேர்ந்தெடுக்கப்பட்ட தொகுப்பு.',
    storyTitle: 'பிராண்ட் கதை',
    story:
      'தனிப்பட்ட தோற்றம், சிந்தனையுள்ள பரிசளிப்பு மற்றும் “Be remembered.” என்ற தெளிவான வாக்குறுதியை மையமாகக் கொண்ட நேர்த்தியான, அணுகக்கூடிய நறுமணப் பாதை.',
    highlightsTitle: 'தயாரிப்பு சிறப்பம்சங்கள்',
    highlights: ['தற்போதைய கையொப்ப அத்தர்கள் மற்றும் நறுமண வடிவங்கள்.', 'பரிசளிக்க ஏற்ற வழங்கல் விருப்பங்கள்.', 'நேரடி நறுமண விசாரணை ஆதரவு.'],
    snapshotTitle: 'AURÉVA by FIROSE — ஒரு பார்வை',
    chips: ['கையொப்ப அத்தர்கள்', 'நறுமணப் பரிசுகள்', 'நேரடி விசாரணைகள்'],
    snapshot: [
      { value: 'நறுமணம்', label: 'தொகுப்பு வகை' },
      { value: 'பரிசுத் தொகுப்புகள்', label: 'வழங்கல் கவனம்' },
      { value: 'WhatsApp', label: 'நேரடி ஆர்டர் வழி' },
      { value: 'பிரத்யேகம்', label: 'பிராண்ட் வலைத்தளம்' },
    ],
    back: 'அனைத்து பிரிவுகளுக்கும் திரும்புங்கள்',
    website: 'நறுமண வலைத்தளத்தைப் பாருங்கள்',
    enquiry: 'வணிக விசாரணை',
  },
};

export function getAurevaCopy(locale: string): AurevaCopy {
  return aurevaCopy[locale] ?? aurevaCopy.en;
}
