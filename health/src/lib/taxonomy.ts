// Health hub taxonomy (round 21 research: 8 categories). URLs: /blog/health/<category>/<subcategory>/.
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

function subs(...pairs: [string, string][]): Subcategory[] {
  return pairs.map(([slug, title]) => ({ slug, title }));
}

export const CATEGORIES: readonly Category[] = [
  {
    slug: 'conditions-and-prevention',
    title: 'Conditions and prevention',
    description: 'Common long-term conditions in India, how to prevent them and when to get checked.',
    subcategories: subs(
      ['diabetes-and-prediabetes', 'Diabetes and prediabetes'],
      ['heart-and-blood-pressure', 'Heart and blood pressure'],
      ['lungs-air-pollution-and-heat', 'Lungs, air pollution and heat'],
      ['gut-liver-and-kidneys', 'Gut, liver and kidneys'],
      ['infections-and-adult-vaccines', 'Infections and adult vaccines'],
      ['cancer-screening', 'Cancer screening'],
      ['bones-joints-and-pain', 'Bones, joints and pain'],
    ),
  },
  {
    slug: 'nutrition-and-weight',
    title: 'Nutrition and weight',
    description:
      'Indian diet guidelines, protein, supplements, weight and the evidence behind weight-loss medicines.',
    subcategories: subs(
      ['indian-diet-guidelines', 'Indian diet guidelines'],
      ['protein-and-supplements', 'Protein and supplements'],
      ['weight-loss-and-glp1-drugs', 'Weight loss and GLP-1 drugs'],
      ['diets-for-conditions', 'Diets for conditions'],
      ['vegetarian-millets-and-plant-based', 'Vegetarian, millets and plant-based'],
      ['food-labels-and-additives', 'Food labels and additives'],
    ),
  },
  {
    slug: 'fitness-and-training',
    title: 'Fitness and training',
    description: 'Strength, walking, running, mobility and training at every age.',
    subcategories: subs(
      ['strength-and-muscle', 'Strength and muscle'],
      ['walking-and-running', 'Walking and running'],
      ['home-and-gym-workouts', 'Home and gym workouts'],
      ['mobility-and-flexibility', 'Mobility and flexibility'],
      ['wearables-and-tracking', 'Wearables and tracking'],
      ['fitness-for-every-age', 'Fitness for every age'],
    ),
  },
  {
    slug: 'sports-and-performance',
    title: 'Sports and performance',
    description: 'Training, injuries, nutrition and policy for people who play sport.',
    subcategories: subs(
      ['cricket-and-team-sports', 'Cricket and team sports'],
      ['endurance-events', 'Endurance events'],
      ['racquet-and-court-sports', 'Racquet and court sports'],
      ['sports-injuries-and-recovery', 'Sports injuries and recovery'],
      ['sports-nutrition-and-fuel', 'Sports nutrition and fuel'],
      ['sports-policy-and-careers', 'Sports policy and careers'],
    ),
  },
  {
    slug: 'mental-health',
    title: 'Mental health',
    description: 'Finding help, treatments, sleep, addiction and your rights under Indian law.',
    subcategories: subs(
      ['anxiety-and-depression', 'Anxiety and depression'],
      ['adult-adhd-and-neurodiversity', 'Adult ADHD and neurodiversity'],
      ['therapy-and-finding-help', 'Therapy and finding help'],
      ['stress-burnout-and-work', 'Stress, burnout and work'],
      ['sleep', 'Sleep'],
      ['addiction-alcohol-and-smoking', 'Addiction, alcohol and smoking'],
      ['crisis-support-and-rights', 'Crisis support and rights'],
    ),
  },
  {
    slug: 'yoga-meditation-and-spirituality',
    title: 'Yoga, meditation and spirituality',
    description: 'Practice, breathwork, meditation and an evidence-graded look at AYUSH.',
    subcategories: subs(
      ['yoga-practice', 'Yoga practice'],
      ['pranayama-and-breathwork', 'Pranayama and breathwork'],
      ['meditation-and-mindfulness', 'Meditation and mindfulness'],
      ['ayurveda-and-ayush-evidence', 'Ayurveda and AYUSH evidence'],
      ['spiritual-traditions-and-philosophy', 'Spiritual traditions and philosophy'],
      ['purpose-gratitude-and-wellbeing', 'Purpose, gratitude and wellbeing'],
    ),
  },
  {
    slug: 'womens-and-mens-health',
    title: "Women's and men's health",
    description: 'Hormones, menopause, deficiencies, sexual and reproductive health.',
    subcategories: subs(
      ['periods-pcos-and-hormones', 'Periods, PCOS and hormones'],
      ['menopause-and-midlife', 'Menopause and midlife'],
      ['anaemia-and-deficiencies', 'Anaemia and deficiencies'],
      ['mens-health-and-testosterone', "Men's health and testosterone"],
      ['sexual-and-reproductive-health', 'Sexual and reproductive health'],
      ['fertility-and-contraception', 'Fertility and contraception'],
    ),
  },
  {
    slug: 'healthcare-access-and-costs',
    title: 'Healthcare access and costs',
    description: 'Free government care, PM-JAY, generic medicines, tests, hospitals and health records.',
    subcategories: subs(
      ['government-health-schemes', 'Government health schemes'],
      ['medicines-generics-and-prices', 'Medicines, generics and prices'],
      ['lab-tests-and-health-checkups', 'Lab tests and health checkups'],
      ['doctors-hospitals-and-second-opinions', 'Doctors, hospitals and second opinions'],
      ['digital-health-records-abha', 'Digital health records (ABHA)'],
      ['medical-travel-and-health-abroad', 'Medical travel and health abroad'],
    ),
  },
];

export function findCategory(slug: string): Category | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function findSubcategory(categorySlug: string, subSlug: string): Subcategory | undefined {
  return findCategory(categorySlug)?.subcategories.find((sub) => sub.slug === subSlug);
}

export function categoryPath(categorySlug: string): string {
  return `/${categorySlug}/`;
}

export function subcategoryPath(categorySlug: string, subSlug: string): string {
  return `/${categorySlug}/${subSlug}/`;
}
