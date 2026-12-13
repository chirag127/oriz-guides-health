// Build-time glossary. A remark plugin (lib/remark-glossary.ts) wraps the first use of each term in a
// post with <GlossaryTerm>, which shows the definition in a native HTML popover (no JavaScript needed).
// Definitions are written by hand (no AI at build time). Keep them short and plain.

export interface GlossaryEntry {
  readonly id: string;
  /** Exact phrases to match, longest first. Matching is case-sensitive for acronyms. */
  readonly terms: readonly string[];
  readonly definition: string;
}

export const GLOSSARY: readonly GlossaryEntry[] = [
  {
    id: 'nominee',
    terms: ['nominee'],
    definition:
      'The person a bank, registrar or insurer pays when the account holder dies. For most assets the nominee holds the money for the legal heirs.',
  },
  {
    id: 'clubbing',
    terms: ['clubbing'],
    definition:
      "Adding another person's income to yours for tax, for example a minor child's income or income from money gifted to a spouse.",
  },
  {
    id: 'stridhan',
    terms: ['stridhan'],
    definition:
      'Property a woman receives before, at or after marriage. It is hers alone, even if others keep it.',
  },
  {
    id: 'kyc',
    terms: ['KYC'],
    definition:
      'Know Your Customer: the identity and address check a bank or fund house must do before opening an account.',
  },
  {
    id: 'sip',
    terms: ['SIP'],
    definition: 'Systematic Investment Plan: a fixed amount invested in a mutual fund every month.',
  },
  {
    id: 'ssy',
    terms: ['Sukanya Samriddhi'],
    definition:
      'A government small-savings account for a girl child under 10, with tax-free interest at maturity.',
  },
  {
    id: 'scss',
    terms: ['SCSS'],
    definition:
      'Senior Citizens Savings Scheme: a government deposit for people aged 60 or more that pays interest every quarter.',
  },
  {
    id: 'pan',
    terms: ['PAN'],
    definition: 'Permanent Account Number: the 10-character tax ID issued by the Income Tax Department.',
  },
  {
    id: 'demat',
    terms: ['demat'],
    definition: 'A dematerialised account that holds shares and other securities in electronic form.',
  },
  {
    id: 'succession-certificate',
    terms: ['succession certificate'],
    definition:
      'A civil court order that lets heirs collect debts and securities of a person who died without a nominee or a clear will.',
  },
  {
    id: 'maintenance-tribunal',
    terms: ['Maintenance Tribunal'],
    definition:
      'A body under the Senior Citizens Act 2007, usually led by the Sub-Divisional Officer, that orders children or heirs to pay a monthly allowance to a parent.',
  },
  {
    id: 'sextortion',
    terms: ['sextortion'],
    definition:
      'Blackmail that threatens to share intimate images unless the victim pays or sends more images.',
  },
];
