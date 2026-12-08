import type { Branch } from './branches';

type BranchBannerSource = Pick<Branch, 'id' | 'name' | 'district'> & {
  slug?: string;
  city?: string;
};

interface BranchBannerDefinition {
  image: string;
  specialty: string;
  aliases: string[];
}

const bannerDefinitions: Record<string, BranchBannerDefinition> = {
  'tenkasi-ho': {
    image: '/images/branch-banners/tenkasi.svg',
    specialty: 'Courtallam Falls & Western Ghats',
    aliases: ['tenkasi', 'Tenkasi Head Office & Residential Academy'],
  },
  'thanjavur-campus': {
    image: '/images/branch-banners/thanjavur.svg',
    specialty: 'Brihadeeswara Temple',
    aliases: ['thanjavur', 'Thanjavur Regional Campus & Hostel'],
  },
  'virudhunagar-center': {
    image: '/images/branch-banners/virudhunagar.svg',
    specialty: 'Andal Temple & Western Ghats',
    aliases: ['virudhunagar', 'Virudhunagar Central Branch'],
  },
  'salem-center': {
    image: '/images/branch-banners/salem.svg',
    specialty: 'Salem Malgova Mangoes',
    aliases: ['salem', 'Salem Junction Branch'],
  },
  'cuddalore-center': {
    image: '/images/branch-banners/cuddalore.svg',
    specialty: 'Silver Beach & Pichavaram Mangroves',
    aliases: ['cuddalore', 'Cuddalore Branch'],
  },
  'villupuram-center': {
    image: '/images/branch-banners/villupuram.svg',
    specialty: 'Gingee Fort',
    aliases: ['villupuram', 'Villupuram Center'],
  },
  'chennai-hub': {
    image: '/images/branch-banners/chennai.svg',
    specialty: 'Marina Lighthouse & Coastal Skyline',
    aliases: ['chennai', 'Chennai City Study Hub', 'Anna Nagar', 'Koyambedu'],
  },
  'tirunelveli-center': {
    image: '/images/branch-banners/tirunelveli.svg',
    specialty: 'Nellaiappar Temple & Tamirabarani',
    aliases: ['tirunelveli', 'Tirunelveli Junction Center'],
  },
  'madurai-center': {
    image: '/images/branch-banners/madurai.svg',
    specialty: 'Meenakshi Temple & Jasmine',
    aliases: ['madurai', 'Madurai City Center'],
  },
  'coimbatore-center': {
    image: '/images/branch-banners/coimbatore.svg',
    specialty: 'Siruvani Hills & Textile Heritage',
    aliases: ['coimbatore', 'Coimbatore Gandhipuram Branch'],
  },
  'trichy-center': {
    image: '/images/branch-banners/trichy.svg',
    specialty: 'Rockfort Temple & Cauvery',
    aliases: ['tiruchirappalli', 'trichy', 'Tiruchirappalli (Trichy) Central Branch'],
  },
  'dindigul-center': {
    image: '/images/branch-banners/dindigul.svg',
    specialty: 'Dindigul Rock Fort & Sirumalai',
    aliases: ['dindigul', 'Dindigul Branch'],
  },
  'thoothukudi-center': {
    image: '/images/branch-banners/thoothukudi.svg',
    specialty: 'Pearl City Harbour',
    aliases: ['thoothukudi', 'tuticorin', 'Thoothukudi (Tuticorin) Center'],
  },
  'kanyakumari-center': {
    image: '/images/branch-banners/kanyakumari.svg',
    specialty: 'Vivekananda Rock & Thiruvalluvar Statue',
    aliases: ['kanniyakumari', 'kanyakumari', 'nagercoil', 'Nagercoil / Kanyakumari Branch'],
  },
  'erode-center': {
    image: '/images/branch-banners/erode.svg',
    specialty: 'Turmeric Capital',
    aliases: ['erode', 'Erode Center'],
  },
  'vellore-center': {
    image: '/images/branch-banners/vellore.svg',
    specialty: 'Vellore Granite Fort',
    aliases: ['vellore', 'Vellore Branch'],
  },
  'thiruvannamalai-center': {
    image: '/images/branch-banners/tiruvannamalai.svg',
    specialty: 'Arunachala Hill & Annamalaiyar Temple',
    aliases: ['tiruvannamalai', 'Tiruvannamalai Center'],
  },
  'dharmapuri-center': {
    image: '/images/branch-banners/dharmapuri.svg',
    specialty: 'Hogenakkal Falls',
    aliases: ['dharmapuri', 'Dharmapuri Center'],
  },
  'karur-center': {
    image: '/images/branch-banners/karur.svg',
    specialty: 'Amaravathi River & Handloom',
    aliases: ['karur', 'Karur Center'],
  },
  'pudukkottai-center': {
    image: '/images/branch-banners/pudukkottai.svg',
    specialty: 'Thirumayam Fort & Sittanavasal',
    aliases: ['pudukkottai', 'Pudukkottai Branch'],
  },
  'sivaganga-center': {
    image: '/images/branch-banners/sivaganga.svg',
    specialty: 'Chettinad Mansions & Athangudi Tiles',
    aliases: ['sivaganga', 'sivagangai', 'Sivagangai Branch'],
  },
  'ramanathapuram-center': {
    image: '/images/branch-banners/ramanathapuram.svg',
    specialty: 'Pamban Sea Bridge & Coral Coast',
    aliases: ['ramanathapuram', 'Ramanathapuram Center'],
  },
  'theni-center': {
    image: '/images/branch-banners/theni.svg',
    specialty: 'Suruli Falls & Cardamom Hills',
    aliases: ['theni', 'allinagaram', 'Theni Allinagaram Branch'],
  },
  'namakkal-center': {
    image: '/images/branch-banners/namakkal.svg',
    specialty: 'Anjaneyar Monolith & Kolli Hills',
    aliases: ['namakkal', 'Namakkal Branch'],
  },
  'nagapattinam-center': {
    image: '/images/branch-banners/nagapattinam.svg',
    specialty: 'Coromandel Coast & Delta',
    aliases: ['nagapattinam', 'Nagapattinam Center'],
  },
  'perambalur-center': {
    image: '/images/branch-banners/perambalur.svg',
    specialty: 'Ranjankudi Fort & Panchamalai',
    aliases: ['perambalur', 'Perambalur Branch'],
  },
  'tirupathur-center': {
    image: '/images/branch-banners/tirupathur.svg',
    specialty: 'Yelagiri Hills',
    aliases: ['tirupathur', 'Tirupathur Center'],
  },
  'ranipet-center': {
    image: '/images/branch-banners/ranipet.svg',
    specialty: 'Palar River & Arcot Heritage',
    aliases: ['ranipet', 'walajapet', 'Ranipet & Walajapet Center'],
  },
};

export const BRANCH_BANNER_IMAGES: Record<string, string> = {};
const branchIdByAlias: Record<string, string> = {};

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

for (const [branchId, definition] of Object.entries(bannerDefinitions)) {
  BRANCH_BANNER_IMAGES[branchId] = definition.image;
  for (const alias of [branchId, ...definition.aliases]) {
    branchIdByAlias[normalize(alias)] = branchId;
  }
}

function resolveBranchId(branch: BranchBannerSource): string {
  for (const value of [branch.slug, branch.city, branch.district, branch.id, branch.name]) {
    if (!value) continue;
    const key = normalize(value);
    if (BRANCH_BANNER_IMAGES[key]) return key;
    const aliasMatch = branchIdByAlias[key];
    if (aliasMatch) return aliasMatch;
  }

  throw new Error(`No branch banner configured for "${branch.id}" (${branch.district}).`);
}

export function getBranchBanner(branch: BranchBannerSource): string {
  return BRANCH_BANNER_IMAGES[resolveBranchId(branch)];
}

export function getBranchSpecialty(branch: BranchBannerSource): string {
  return bannerDefinitions[resolveBranchId(branch)].specialty;
}
