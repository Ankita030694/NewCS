import type { BlogWriter } from './blog-site-types';

// What Claude is told about CredSettle when it writes a post. Server only.
export const BLOG_WRITER: BlogWriter = {
  about: 'CredSettle, an Indian company that helps borrowers settle credit card dues, app loans and personal loans with their lenders',
  reader: 'The reader has usually fallen behind on a card or loan and is reading on a phone. They want to know what their bank or app can do, what they can ask for, and what to do next.',
  ending: 'End with one short paragraph on when it is worth getting help with the settlement talks, linking to /contact.',
  rules: [
    'Write about one lender, one scheme or one kind of card or app loan at a time, and give the steps for that lender. General guides on loan settlement already exist on this site.',
    'CredSettle talks to lenders for the borrower. Do not say it is a law firm, a bank or approved by RBI.',
    'Say plainly that a settled account can be reported as "settled" and may lower the credit score.',
    'Do not promise a waiver percentage. Give a range only when the research notes have a source for it.',
  ],
  researchNotes: [
    "For a bank's own scheme (one-time settlement, Samadhan and similar), find the bank's current notice or policy page, its last date and who can apply.",
  ],
  officialSites: {
    'https://cms.rbi.org.in': 'Complaint portal (Reserve Bank of India)',
    'https://sachet.rbi.org.in': 'Sachet portal for reporting illegal lenders and deposits (Reserve Bank of India)',
    'https://cybercrime.gov.in': 'National Cyber Crime Reporting Portal (Ministry of Home Affairs)',
    'https://consumerhelpline.gov.in': 'National Consumer Helpline (Department of Consumer Affairs)',
    'https://nalsa.gov.in': 'National Legal Services Authority (NALSA)',
  },
  alwaysLink: ['/contact', '/loan-settlement'],
  servicePages: [
    { url: '/loan-settlement', title: 'Loan Settlement in India' },
    { url: '/services/credit-card-settlement', title: 'Credit Card Settlement' },
    { url: '/services/personal-loan-settlement', title: 'Personal Loan Settlement' },
    { url: '/services/app-loan-settlement', title: 'App Loan and Instant Loan Settlement' },
    { url: '/services/business-loan-settlement', title: 'Business and MSME Loan Settlement' },
    { url: '/services/car-loan-settlement', title: 'Car and Vehicle Loan Settlement' },
    { url: '/services/nbfc-loan-settlement', title: 'NBFC Loan Settlement' },
    { url: '/services/anti-harassment', title: 'Help Against Recovery Agent Harassment' },
    { url: '/services/cheque-bounce-lawyer', title: 'Cheque Bounce Help' },
    { url: '/services/credit-score-builder', title: 'Credit Score and CIBIL Builder' },
    { url: '/debt-management-services', title: 'Debt Management Services' },
    { url: '/debt-settlement-vs-debt-consolidation', title: 'Debt Settlement vs Debt Consolidation' },
    { url: '/tools', title: 'Loan and Settlement Calculators' },
    { url: '/services', title: 'All CredSettle Services' },
    { url: '/about', title: 'About CredSettle' },
    { url: '/contact', title: 'Contact CredSettle' },
  ],
  title: { max: 60 },
  metaTitle: { min: 50, max: 58, note: 'Same subject as the title in different words.' },
  metaDescription: { min: 135, max: 145 },
  maxOutsidePages: 5,
  topicGuard: {
    // These searches are kept for the sister sites, so the group's sites do not compete with each other
    pattern: /\b(lok\s+adalat|section\s+(138|25)|payday|sarfaesi|drt|recovery\s+agents?\s+rules?|harass(ment|ing)?|legal\s+notice|salary\s+account|salaried)\b/i,
    message: 'This topic is kept for a sister site (AMA Legal Solutions or SettleLoans), so the sites do not compete on Google. CredSettle covers one card issuer, one bank scheme or one app lender at a time.',
    block: false,
  },
  cover: {
    look: 'Colours: white, deep navy (#0C2756) and bright blue (#007AFF). Clean and modern, like a finance brand.',
    layouts: {
      light_left: 'The headline sits on a white panel on the left 48% of the picture, in navy and blue. The photo fills the right side behind a straight blue edge.',
      light_slant: 'The headline sits on a white panel with a slanted bright-blue edge on the left 50% of the picture, in navy and blue. The photo fills the right side.',
      dark_left: 'The headline sits on a deep navy panel on the left 48% of the picture, in white and bright blue. The photo fills the right side.',
    },
    accent: 'bright blue',
    strip: 'Under the headline, three small round blue line icons',
    people: 'ordinary Indian card holders or borrowers at home, at work or at a bank branch',
    examples: 'a woman checking a card statement at her kitchen table, a shop owner reading a bank letter, a young man looking at loan apps on his phone',
    avoid: 'No logos, bank names, watermarks, scales of justice, handshakes, clutter or distorted faces.',
  },
};
