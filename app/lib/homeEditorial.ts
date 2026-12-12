type EditorialHomeCopy = {
  heroEyebrow: string;
  heroTitle: string;
  heroBody: string;
  catalogueCta: string;
  distributorCta: string;
  categoriesEyebrow: string;
  categoriesTitle: string;
  categoriesBody: string;
  categoryLabels: string[];
  niraEyebrow: string;
  niraTitle: string;
  niraBody: string;
  niraStatus: string;
  companyEyebrow: string;
  companyTitle: string;
  companyBody: string;
  established: string;
  heritage: string;
  divisions: string;
  portfolioEyebrow: string;
  portfolioTitle: string;
  portfolioBody: string;
  wholesaleEyebrow: string;
  wholesaleTitle: string;
  wholesaleBody: string;
  wholesaleCta: string;
  contactCta: string;
};

const copy: Record<string, EditorialHomeCopy> = {
  en: {
    heroEyebrow: 'Everyday cleaning, clearly organised',
    heroTitle: 'Practical home care for the spaces people use every day.',
    heroBody:
      'Neat & Fresh brings together laundry, kitchen, floor, toilet and pest-control formats for household, office and institutional housekeeping.',
    catalogueCta: 'Explore the catalogue',
    distributorCta: 'Distributor enquiries',
    categoriesEyebrow: 'Neat & Fresh catalogue',
    categoriesTitle: 'Find the right format, faster.',
    categoriesBody:
      'Browse the existing catalogue by familiar cleaning tasks, pack sizes and product formats.',
    categoryLabels: ['Laundry', 'Toilet care', 'Floor & surface', 'Kitchen care', 'Pest control'],
    niraEyebrow: 'In development · Not yet for sale',
    niraTitle: 'FIROSE NIRA · NIRA NAAR7',
    niraBody:
      'A ready-to-cook porridge mix currently in development as part of the upcoming FIROSE NIRA nutrition line. Product information will be shared only when it is ready for release.',
    niraStatus: 'Upcoming nutrition line — no orders or pre-orders are being accepted.',
    companyEyebrow: 'FIROSE Enterprises',
    companyTitle: 'A focused group, built category by category.',
    companyBody:
      'Established in 2018, with business heritage dating back to 1980, FIROSE operates four divisions spanning fragrance, consumer care, housekeeping and enterprise technology.',
    established: 'Established 2018',
    heritage: 'Roots since 1980',
    divisions: '4 operating divisions',
    portfolioEyebrow: 'The wider portfolio',
    portfolioTitle: 'Distinct divisions. One operating discipline.',
    portfolioBody:
      'AURÉVA by FIROSE, Femison and Future Beyond Technology remain visible alongside Neat & Fresh, each with its own category focus and route to enquiry.',
    wholesaleEyebrow: 'For trade and institutions',
    wholesaleTitle: 'Let’s discuss distribution, wholesale or institutional supply.',
    wholesaleBody:
      'Share your market, channel and product interest with the FIROSE business team for a direct response.',
    wholesaleCta: 'Start a business enquiry',
    contactCta: 'View contact details',
  },
  ta: {
    heroEyebrow: 'அன்றாடத் தூய்மை, தெளிவாக ஒழுங்குபடுத்தப்பட்டது',
    heroTitle: 'மக்கள் தினமும் பயன்படுத்தும் இடங்களுக்கான நடைமுறை வீட்டுப் பராமரிப்பு.',
    heroBody:
      'Neat & Fresh வீடு, அலுவலகம் மற்றும் நிறுவனப் பராமரிப்புக்கான துணி துவைப்பு, சமையலறை, தரை, கழிப்பறை மற்றும் பூச்சிக் கட்டுப்பாட்டு தயாரிப்பு வடிவங்களை ஒருங்கிணைக்கிறது.',
    catalogueCta: 'தயாரிப்புப் பட்டியலைப் பாருங்கள்',
    distributorCta: 'விநியோகஸ்தர் விசாரணைகள்',
    categoriesEyebrow: 'Neat & Fresh தயாரிப்புப் பட்டியல்',
    categoriesTitle: 'சரியான தயாரிப்பு வடிவத்தை விரைவாகக் கண்டறியுங்கள்.',
    categoriesBody: 'பரிச்சயமான துப்புரவுப் பணிகள், பேக் அளவுகள் மற்றும் தயாரிப்பு வடிவங்களின்படி பட்டியலை ஆராயுங்கள்.',
    categoryLabels: ['துணி துவைப்பு', 'கழிப்பறை பராமரிப்பு', 'தரை மற்றும் மேற்பரப்பு', 'சமையலறை பராமரிப்பு', 'பூச்சிக் கட்டுப்பாடு'],
    niraEyebrow: 'உருவாக்கத்தில் உள்ளது · இன்னும் விற்பனைக்கு இல்லை',
    niraTitle: 'FIROSE NIRA · NIRA NAAR7',
    niraBody:
      'வரவிருக்கும் FIROSE NIRA ஊட்டச்சத்து வரிசையின் ஒரு பகுதியாக தற்போது உருவாக்கத்தில் உள்ள, சமைக்கத் தயாரான கஞ்சி கலவை. வெளியீட்டுக்கு தயாரான பின்னரே தயாரிப்பு தகவல்கள் பகிரப்படும்.',
    niraStatus: 'வரவிருக்கும் ஊட்டச்சத்து வரிசை — ஆர்டர்கள் அல்லது முன்பதிவுகள் ஏற்கப்படவில்லை.',
    companyEyebrow: 'FIROSE Enterprises',
    companyTitle: 'ஒவ்வொரு வகையாக உருவாக்கப்பட்ட ஒரு கவனம் கொண்ட குழுமம்.',
    companyBody:
      '2018-ல் நிறுவப்பட்டு, 1980 முதல் வணிகப் பாரம்பரியம் கொண்ட FIROSE, நறுமணம், நுகர்வோர் பராமரிப்பு, வீட்டுப்பராமரிப்பு மற்றும் நிறுவனத் தொழில்நுட்பம் என நான்கு பிரிவுகளை இயக்குகிறது.',
    established: 'நிறுவப்பட்டது 2018',
    heritage: '1980 முதல் வேர்கள்',
    divisions: '4 செயல்பாட்டு பிரிவுகள்',
    portfolioEyebrow: 'விரிவான தொகுப்பு',
    portfolioTitle: 'தனித்தனி பிரிவுகள். ஒரே செயல்பாட்டு ஒழுக்கம்.',
    portfolioBody:
      'AURÉVA by FIROSE, Femison மற்றும் Future Beyond Technology ஆகியவை Neat & Fresh உடன் தொடர்ந்து இடம்பெறுகின்றன; ஒவ்வொன்றிற்கும் தனித்துறை கவனமும் விசாரணைப் பாதையும் உள்ளது.',
    wholesaleEyebrow: 'வர்த்தகம் மற்றும் நிறுவனங்களுக்கு',
    wholesaleTitle: 'விநியோகம், மொத்த விற்பனை அல்லது நிறுவன வழங்கல் குறித்து பேசலாம்.',
    wholesaleBody:
      'நேரடி பதிலுக்காக உங்கள் சந்தை, விற்பனை வழி மற்றும் தயாரிப்பு ஆர்வத்தை FIROSE வணிகக் குழுவுடன் பகிருங்கள்.',
    wholesaleCta: 'வணிக விசாரணையைத் தொடங்குங்கள்',
    contactCta: 'தொடர்பு விவரங்களைப் பாருங்கள்',
  },
};

export function getEditorialHomeCopy(locale: string): EditorialHomeCopy {
  return copy[locale] ?? copy.en;
}
