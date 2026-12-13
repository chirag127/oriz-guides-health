// Family hub taxonomy: 7 categories and their subcategories (blog16 taxonomy research, accepted in round 20).
// Folder names under content/ use these slugs as-is: content/<category>/<subcategory>/<slug>.mdx.

export interface Subcategory {
  readonly slug: string;
  readonly title: string;
}

export interface Category {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly subcategories: readonly Subcategory[];
}

const SPECIAL_WORDS: Record<string, string> = {
  ssy: 'SSY',
  nps: 'NPS',
  gst: 'GST',
  rte: 'RTE',
  ivf: 'IVF',
  ids: 'IDs',
  and: 'and',
  for: 'for',
  by: 'by',
  of: 'of',
};

/** Turns a slug into a sentence-case title, keeping known acronyms in capitals. */
export function slugTitle(slug: string): string {
  const words = slug.split('-').map((word, index) => {
    const special = SPECIAL_WORDS[word];
    if (special) return special;
    return index === 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word;
  });
  return words.join(' ');
}

function subs(slugs: readonly string[], overrides: Record<string, string> = {}): Subcategory[] {
  return slugs.map((slug) => ({ slug, title: overrides[slug] ?? slugTitle(slug) }));
}

export const CATEGORIES: readonly Category[] = [
  {
    slug: 'family-money-and-paperwork',
    title: 'Family money and paperwork',
    description:
      'Joint accounts, money in marriage, child savings, family insurance, nominations, wills and the documents a family needs.',
    subcategories: subs(
      [
        'child-savings-ssy-and-nps-vatsalya',
        'education-funding',
        'couple-finance-and-joint-accounts',
        'family-insurance',
        'wills-nominees-and-estate',
        'family-documents-and-ids',
        'sandwich-generation-budgeting',
      ],
      { 'child-savings-ssy-and-nps-vatsalya': 'Child savings: SSY and NPS Vatsalya' },
    ),
  },
  {
    slug: 'pregnancy-and-baby',
    title: 'Pregnancy and baby',
    description:
      'Planning a baby, pregnancy week by week, birth costs, newborn care, vaccines and sleep (0 to 2 years).',
    subcategories: subs(
      [
        'planning-and-fertility',
        'pregnancy-week-by-week',
        'birth-and-hospital-costs',
        'newborn-care',
        'baby-vaccines-and-milestones',
        'feeding-and-sleep',
        'adoption-ivf-and-surrogacy',
      ],
      { 'adoption-ivf-and-surrogacy': 'Adoption, IVF and surrogacy' },
    ),
  },
  {
    slug: 'kids-and-teens',
    title: 'Kids and teens',
    description:
      'School boards and fees, child health, screen time, pocket money, activities and child IDs (3 to 18 years).',
    subcategories: subs(
      [
        'school-boards-and-admissions',
        'school-fees-and-rte',
        'child-health-and-development',
        'special-needs-and-neurodivergence',
        'screen-time-and-online-safety',
        'teens-money-and-driving',
        'home-learning-and-activities',
        'child-ids-and-travel',
      ],
      { 'school-fees-and-rte': 'School fees and RTE' },
    ),
  },
  {
    slug: 'weddings',
    title: 'Weddings',
    description:
      'Biodata, wedding budgets and GST, vendor contracts, rituals, gold, gifts, registration and honeymoons.',
    subcategories: subs(
      [
        'biodata-and-matchmaking',
        'wedding-budget-and-gst',
        'venues-and-vendor-contracts',
        'rituals-by-community',
        'wedding-gold-and-shopping',
        'invitations-and-gifts',
        'marriage-registration',
        'honeymoon-and-destination-weddings',
      ],
      { 'wedding-budget-and-gst': 'Wedding budget and GST' },
    ),
  },
  {
    slug: 'relationships-and-marriage',
    title: 'Relationships and marriage',
    description:
      'Dating and matrimonial site safety, communication, in-laws, live-in rights, separation, maintenance and custody.',
    subcategories: subs([
      'dating-and-matrimonial-site-safety',
      'communication-and-conflict',
      'married-life-and-in-laws',
      'live-in-relationships-and-rights',
      'separation-and-divorce',
      'maintenance-and-custody',
      'blended-and-single-parent-families',
    ]),
  },
  {
    slug: 'senior-living-and-caregiving',
    title: 'Senior living and caregiving',
    description:
      'Pensions, senior tax and banking, health insurance, caring for parents, senior rights, scam safety and active ageing.',
    subcategories: subs(
      [
        'senior-income-and-pensions',
        'senior-tax-and-banking',
        'health-insurance-and-vay-vandana',
        'caregiving-for-aging-parents',
        'retirement-homes-and-home-care',
        'senior-rights-and-maintenance-law',
        'scam-and-tech-safety-for-seniors',
        'active-ageing',
      ],
      { 'health-insurance-and-vay-vandana': 'Health insurance and Vay Vandana' },
    ),
  },
  {
    slug: 'pets',
    title: 'Pets',
    description:
      'Dogs, cats, adoption, vet care and vaccines, food, training, travel with pets, and pet laws and costs.',
    subcategories: subs([
      'dogs',
      'cats',
      'adoption-and-breeds',
      'pet-health-and-vaccines',
      'food-and-nutrition',
      'training-and-behaviour',
      'travel-and-relocation',
      'pet-laws-costs-and-insurance',
    ]),
  },
];

export function findCategory(slug: string): Category | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function findSubcategory(categorySlug: string, subSlug: string): Subcategory | undefined {
  return findCategory(categorySlug)?.subcategories.find((sub) => sub.slug === subSlug);
}
