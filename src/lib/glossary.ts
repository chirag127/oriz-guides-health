// Build-time glossary. The remark plugin in lib/remark-glossary.ts wraps the first use of each term in a
// post with <Term>, which renders a native HTML popover (no JavaScript). Written by hand, no AI at runtime.
export interface GlossaryTerm {
  readonly id: string;
  /** Exact text to match (case sensitive, whole word). */
  readonly match: string;
  readonly title: string;
  readonly definition: string;
}

export const GLOSSARY: readonly GlossaryTerm[] = [
  {
    id: 'pm-jay',
    match: 'PM-JAY',
    title: 'PM-JAY',
    definition:
      'Pradhan Mantri Jan Arogya Yojana, the Ayushman Bharat scheme that pays for hospital care for eligible families, up to Rs 5 lakh per family per year.',
  },
  {
    id: 'vay-vandana',
    match: 'Vay Vandana',
    title: 'Ayushman Vay Vandana card',
    definition: 'A PM-JAY card for every person aged 70 or more, whatever their income.',
  },
  {
    id: 'abha',
    match: 'ABHA',
    title: 'ABHA',
    definition:
      'Ayushman Bharat Health Account: a 14-digit health ID that links your health records under the Ayushman Bharat Digital Mission.',
  },
  {
    id: 'cghs',
    match: 'CGHS',
    title: 'CGHS',
    definition:
      'Central Government Health Scheme: medical care for central government employees, pensioners and their families.',
  },
  {
    id: 'esic',
    match: 'ESIC',
    title: 'ESIC',
    definition:
      "Employees' State Insurance Corporation: it runs health insurance and medical care for covered workers and their families.",
  },
  {
    id: 'ndps',
    match: 'NDPS Act',
    title: 'NDPS Act',
    definition:
      "The Narcotic Drugs and Psychotropic Substances Act 1985, India's criminal law on narcotic drugs and psychotropic substances.",
  },
  {
    id: 'cdsco',
    match: 'CDSCO',
    title: 'CDSCO',
    definition:
      "Central Drugs Standard Control Organisation: India's national medicines regulator, under the Ministry of Health and Family Welfare.",
  },
  {
    id: 'glp-1',
    match: 'GLP-1',
    title: 'GLP-1',
    definition:
      'Glucagon-like peptide-1, a gut hormone. GLP-1 medicines copy it: they lower blood sugar after meals and reduce appetite.',
  },
  {
    id: 'tele-manas',
    match: 'Tele-MANAS',
    title: 'Tele-MANAS',
    definition: 'The free national mental health helpline: call 14416 or 1-800-891-4416, day or night.',
  },
  {
    id: 'dmhp',
    match: 'DMHP',
    title: 'DMHP',
    definition:
      'District Mental Health Programme: free mental health clinics and medicines at district hospitals.',
  },
  {
    id: 'nabl',
    match: 'NABL',
    title: 'NABL',
    definition:
      'National Accreditation Board for Testing and Calibration Laboratories: it checks and accredits labs in India.',
  },
  {
    id: 'pmbjp',
    match: 'PMBJP',
    title: 'PMBJP',
    definition:
      'Pradhan Mantri Bhartiya Janaushadhi Pariyojana: the scheme behind Jan Aushadhi Kendras, which sell low-cost generic medicines.',
  },
  {
    id: 'bmi',
    match: 'BMI',
    title: 'BMI',
    definition: 'Body mass index: weight in kilograms divided by height in metres, squared.',
  },
  {
    id: 'aiims',
    match: 'AIIMS',
    title: 'AIIMS',
    definition: 'All India Institute of Medical Sciences: a group of central government medical institutes.',
  },
  {
    id: 'cbt',
    match: 'CBT',
    title: 'CBT',
    definition:
      'Cognitive behavioural therapy: a talking therapy that works on the links between thoughts, feelings and actions.',
  },
];
