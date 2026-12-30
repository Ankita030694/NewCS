// All wording for the new design, taken from the approved "Design 14" canvas.
import type { PicName } from './Pic';

export const ADDRESS = '4th Floor, 2493AP, Block G, Sushant Lok 2, Sector 57, Gurugram, Haryana 122001';

export const SERVICES: { title: string; text: string; points: string[]; pic: PicName }[] = [
  {
    title: 'Personal Loan Settlement',
    text: 'We recognize that life’s financial challenges can be unpredictable. Our experts negotiate with lenders to secure manageable settlement plans for your unsecured personal loans.',
    points: [
      'Expert negotiation with lenders',
      'Manageable settlement plans',
      'Legal protection throughout',
      'Reduced financial burden'
    ],
    pic: 'wallet'
  },
  {
    title: 'Credit Card Settlement',
    text: 'Credit card debt can be overwhelming due to high interest rates. We secure an affordable One-Time Settlement (OTS), helping you save money and improve your financial outlook.',
    points: [
      'One-Time Settlement (OTS)',
      'Reduced interest rates',
      'Significant savings',
      'Improved credit score'
    ],
    pic: 'card'
  },
  {
    title: 'Business Loan Settlement',
    text: 'Business loan defaults can threaten your company’s future. We negotiate flexible repayment terms and settlement options to help your business recover and thrive.',
    points: [
      'Flexible repayment terms',
      'Business recovery support',
      'Asset protection',
      'Legal compliance'
    ],
    pic: 'bag'
  },
  {
    title: 'Car Loan Settlement',
    text: 'Since car loans are secured, a default risks asset loss. We negotiate reduced balances and manageable payments, easing the fear of losing your vehicle while restoring stability.',
    points: [
      'Reduced loan balance',
      'Vehicle protection',
      'Manageable payments',
      'Financial stability'
    ],
    pic: 'car'
  },
  {
    title: 'App Loan Settlement',
    text: 'Stop aggressive, illegal harassment from digital lending apps immediately. We provide legal representation to secure a final, RBI-compliant One-Time Settlement (OTS).',
    points: [
      'Stop harassment immediately',
      'RBI-compliant settlement',
      'Legal representation',
      'Digital loan protection'
    ],
    pic: 'app'
  },
  {
    title: 'NBFC Loan Settlement',
    text: 'Non-Banking Financial Companies often have different settlement policies. We navigate these complexities to secure favorable terms and protect your financial interests.',
    points: [
      'Specialized NBFC expertise',
      'Favorable settlement terms',
      'Policy navigation',
      'Financial interest protection'
    ],
    pic: 'bank'
  },
  {
    title: 'Rebuild & Boost Your Credit Score',
    text: 'Ready for real improvement? Our service gives you the advantage. We quickly analyze your report, fix errors with targeted disputes, and teach you the best ways to keep your score high. Start your journey to a better financial future today.',
    points: [],
    pic: 'gauge'
  }
];

export const OTHER_LOANS = [
  {
    title: 'Business Loan Settlement',
    text: 'Facing cash flow issues or business loss? We negotiate with banks to settle your unsecured commercial loans legally.',
    href: '/services/business-loan-settlement'
  },
  {
    title: 'Car Loan Settlement',
    text: 'Struggling with car loan EMIs? We negotiate lower payoff amounts and protect your vehicle from illegal seizure.',
    href: '/services/car-loan-settlement'
  },
  {
    title: 'App Loan Settlement',
    text: 'Stop threats and harassment from instant loan apps. We provide legal defense and secure official loan closures.',
    href: '/services/app-loan-settlement'
  },
  {
    title: 'NBFC Loan Settlement',
    text: 'Settle unpaid loans from NBFC lenders. Our advocates negotiate big principal discounts and full legal closure.',
    href: '/services/nbfc-loan-settlement'
  }
];

export const HOME_LOAN_TEXT = 'Settle unpaid personal loans through legal negotiation. Get up to 50% to 75% waiver on total dues and close your loan with a bank NOC.';

export const HOME_CARD_TEXT = 'High card interest can trap your income. We negotiate a one-time settlement (OTS) to cut interest and clear your card balance.';

export const HARASSMENT = {
  title: 'Stop Recovery Agent Harassment: Protect Your Rights',
  intro: 'Are you facing non-stop calls, threats, or home visits? CredSettle gives you fast legal protection under RBI rules. We stop illegal pressure and help you settle your loans safely.',
  close: 'Our legal advocates ensure lenders follow code of conduct rules while securing debt relief for you.'
};

export const HOME_WORRIES = [
  {
    worry: 'Non-stop calls',
    title: 'Call Forwarding Service',
    text: 'Send all recovery calls directly to our legal helpline.'
  },
  {
    worry: 'Threats',
    title: 'Formal Complaint Filing',
    text: 'We file complaints with RBI and police against illegal threats.'
  },
  {
    worry: 'Home visits',
    title: 'Cease & Desist Notices',
    text: 'Our legal advocates issue notices to halt agent visits right away.'
  }
];

export const SERVICE_WORRIES = [
  {
    worry: 'Constant calls',
    title: 'Call Forwarding Services',
    text: 'Divert all recovery calls directly to our legal helpline.'
  },
  {
    worry: 'Threats',
    title: 'Complaint Filing',
    text: 'We file formal complaints with RBI, NCH, and Cyber Police against harassment.'
  },
  {
    worry: 'Home visits',
    title: 'Cease & Desist Notices',
    text: 'Our legal team issues notices to stop illegal recovery activities immediately.'
  }
];

export const SETTLED = [
  {
    bank: 'ICICI Bank',
    owed: '₹5,16,416',
    paid: '₹2,20,000',
    percent: 42.6
  },
  {
    bank: 'IndusInd Bank',
    owed: '₹1,82,069',
    paid: '₹51,800',
    percent: 28.5
  },
  {
    bank: 'RBL Bank',
    owed: '₹1,24,404',
    paid: '₹32,000',
    percent: 25.7
  },
  {
    bank: 'SBI Card',
    owed: '₹90,513',
    paid: '₹27,160',
    percent: 30
  }
];

export const STEPS: { title: string; text: string; pic: PicName }[] = [
  {
    title: 'Review',
    text: 'Our legal team reviews your debt and proves financial hardship.',
    pic: 'review'
  },
  {
    title: 'Negotiate',
    text: 'We negotiate directly with your lender to get the highest waiver allowed by bank rules.',
    pic: 'talk'
  },
  {
    title: 'Pay once',
    text: 'You make one lower, one-time payment.',
    pic: 'coin'
  },
  {
    title: 'Get your NOC',
    text: 'You close your loan with a bank NOC.',
    pic: 'noc'
  }
];

export const AFTER_FORM: { title: string; text: string; pic: PicName }[] = [
  {
    title: 'Submit the form',
    text: 'Share your basic details with us.',
    pic: 'send'
  },
  {
    title: 'Our experts review the details',
    text: '',
    pic: 'review'
  },
  {
    title: 'You get a call',
    text: 'We guide you through the loan settlement process.',
    pic: 'call'
  }
];

export const STORIES = [
  {
    quote: 'CredSettle stopped the constant harassment immediately. They negotiated a Personal Loan settlement for far less than I owed, restoring my peace of mind and dignity.',
    name: 'Ram Badhoriya',
    service: 'Personal Loan Settlement'
  },
  {
    quote: 'After months of stress from credit card debt, CredSettle helped me settle my outstanding balance at 40% of the original amount. The process was smooth and professional.',
    name: 'Prabhdeep Singh',
    service: 'Credit Card Settlement'
  },
  {
    quote: 'I was struggling with my car loan payments. CredSettle negotiated a settlement that saved me thousands and helped me get back on track financially. Highly recommended!',
    name: 'Venugopal K.',
    service: 'Car Loan Settlement'
  }
];

export const WHY = {
  title: "Why CredSettle is India's Most Trusted Loan Settlement Company",
  lead: 'Save 50% or More on Your Outstanding Debts and Achieve Legal Protection.',
  text: 'Settle your loans safely under RBI rules. Our legal team handles recovery calls and negotiates big savings for you.',
  points: [
    {
      title: 'RBI-Compliant Process',
      text: 'We follow Reserve Bank of India rules for debt settlement. Every step is safe, lawful, and clear.'
    },
    {
      title: 'Expert Negotiation',
      text: 'Our legal team negotiates with banks to cut your debt by up to 70%. We get you the lowest one-time payment.'
    },
    {
      title: 'Expert Legal Team',
      text: 'Your case is run by qualified advocates and debt experts. This ensures big savings and total legal safety.'
    },
    {
      title: 'Zero Harassment Policy',
      text: 'We step in legally to stop rude recovery calls and home visits. Your peace of mind comes first.'
    },
    {
      title: 'Transparent Fees & CIBIL Support',
      text: 'Rebuild your credit with clear terms and no hidden fees. We do all the legal paperwork for you.'
    }
  ]
};

export const ABOUT_POINTS = [
  {
    title: 'Facing Heavy Debt? You Are Not Alone',
    text: 'At CredSettle, we provide legal debt relief to ease your stress. We negotiate with lenders to lower your credit card dues and personal loans through safe, RBI-compliant steps.'
  },
  {
    title: 'Our RBI-Compliant Process: Trust and Security',
    text: 'We negotiate directly with banks and NBFCs on your behalf. Every settlement follows strict RBI rules, ensuring legal safety, fair terms, and full debt relief.'
  },
  {
    title: 'Your Fast Track to Debt Freedom',
    text: 'Our experienced team helps you settle loans easily and rebuild your financial life. We use proven legal steps to help thousands of borrowers live free of debt and stress.'
  }
];

export const CREDIT_SCORE = {
  title: 'Improve your Credit Score',
  lead: 'Boost Your Credit Score Now',
  text: 'Ready for real improvement? Our service gives you the advantage. We quickly analyze your report, fix errors with targeted disputes, and teach you the best ways to keep your score high. Start your journey to a better financial future today.'
};

/** Everyday words: a short, direct reply first, then the detail. */
export type Question = { pic: PicName; question: string; short: string; answer: string };

export const HOME_FAQ: Question[] = [
  {
    pic: 'file',
    question: 'What does an RBI-compliant settlement mean?',
    short: 'It means closing your loan by RBI rules.',
    answer: 'The bank gives you a written letter. It protects you if anyone asks for that money again.',
  },
  {
    pic: 'talk',
    question: 'How do you get the bank to reduce my dues?',
    short: 'We talk to the bank for you.',
    answer: 'Our legal team checks your loans, shows the bank why you cannot pay in full, and asks for the biggest cut its rules allow.',
  },
  {
    pic: 'card',
    question: 'Can I settle all my loans and cards together?',
    short: 'Yes, in one single plan.',
    answer: 'We start with the most urgent ones. Then we talk to each bank to save you the most money.',
  },
  {
    pic: 'gauge',
    question: 'Will my credit score go down?',
    short: 'Yes, but only for a short time.',
    answer: 'Settling stops legal action. After that, you can start building your CIBIL score again.',
  },
  {
    pic: 'cal',
    question: 'How long does it take?',
    short: 'Most people get a first offer in 30 to 45 days.',
    answer: 'It depends on how fast your bank replies and how soon you share your papers.',
  },
];

export const SERVICES_FAQ: Question[] = [
  {
    pic: 'cal',
    question: 'How long will it take?',
    short: 'Usually 12 to 48 months.',
    answer: 'It depends on how much you owe and how fast your bank replies. We work fast to get you a good deal.',
  },
  {
    pic: 'gauge',
    question: 'Will my credit score go down?',
    short: 'Yes, at first.',
    answer: 'After that, we help you build it back up. Settling a loan is still better than not paying it.',
  },
  {
    pic: 'card',
    question: 'Which loans can you settle?',
    short: 'Credit cards and most loans.',
    answer: 'We settle personal, business, car, app and NBFC loans. Home loans work in a different way, so ask us first.',
  },
  {
    pic: 'coin',
    question: 'How much money can I save?',
    short: 'Most people save 30% to 60%.',
    answer: 'Every case is different. We push for the lowest amount, and we always stay within the law.',
  },
  {
    pic: 'shield',
    question: 'Is loan settlement legal in India?',
    short: 'Yes, it is fully legal.',
    answer: 'We follow RBI rules in every settlement we do.',
  },
  {
    pic: 'ring',
    question: 'What if recovery agents keep troubling me?',
    short: 'We step in and stop it the legal way.',
    answer: 'Your calls can come to us. We complain to the RBI and the consumer helpline (NCH), and send the agents a legal notice to stop.',
  },
];

export const ABOUT_FAQ: Question[] = [
  {
    pic: 'person',
    question: 'Who is CredSettle?',
    short: 'We help people settle loans they cannot pay.',
    answer: 'We follow RBI rules, stop recovery agents from troubling you, and treat you with respect.',
  },
  {
    pic: 'review',
    question: 'Have you helped people like me before?',
    short: 'Yes, thousands of people and businesses across India.',
    answer: 'Our legal team has the experience to settle your loan safely.',
  },
  {
    pic: 'heart',
    question: 'How do you settle my loan?',
    short: 'By the law, and with respect for you.',
    answer: 'We settle by RBI rules, stop the harassment, and show you clear steps to become debt-free.',
  },
  {
    pic: 'shield',
    question: 'Why should I choose CredSettle?',
    short: 'You get legal experts who also care about you.',
    answer: 'We settle by RBI rules, protect you from harassment, and help you stand on your feet again.',
  },
];

export const RESOURCES_FAQ: Question[] = [
  {
    pic: 'cal',
    question: 'How often do you add new guides?',
    short: 'Every week.',
    answer: 'We write about talking to banks, new rules, and easy ways to pay back.',
  },
  {
    pic: 'talk',
    question: 'Can I ask for a topic?',
    short: 'Yes, please do.',
    answer: 'Tell us in the contact form. We write first about what most people ask for.',
  },
  {
    pic: 'file',
    question: 'Is this legal advice for my own case?',
    short: 'No, these guides are for everyone.',
    answer: 'For advice on your own case, talk to our settlement team.',
  },
  {
    pic: 'coin',
    question: 'Do I have to pay to read them?',
    short: 'No, everything is free.',
    answer: 'All guides and downloads are free for your own use.',
  },
  {
    pic: 'eye',
    question: 'Where can I see the newest guides?',
    short: 'On our website and social media.',
    answer: 'Visit again any time, or follow us to know when something new is out.',
  },
];

export const CONTACT_FAQ: Question[] = [
  {
    pic: 'talk',
    question: 'How can I reach you?',
    short: 'On WhatsApp, by email or at our office.',
    answer: `Message us on WhatsApp, write to info@credsettle.com, or visit us at ${ADDRESS}.`,
  },
  {
    pic: 'wallet',
    question: 'Do you give loans?',
    short: 'No, we do not give loans.',
    answer: 'We only help you settle the loans you already have, by RBI rules.',
  },
  {
    pic: 'send',
    question: 'What should I write in the form?',
    short: 'Your name, number, email and state.',
    answer: 'In the message box you can also tell us your city, your job, your monthly income, how much you owe, if agents are troubling you, and how much you can pay now.',
  },
];

export const VISIT_TEXT = [
  'Sit with our legal and money experts and talk face to face about recovery agents, credit card dues or any loan.',
  'We know asking for help is hard. Here it is safe and private, and nobody will judge you.',
  'We look at all your loans and make a plan that fits what you can pay. You may be able to cut what you owe by up to 50%, stop the troubling calls, and close your loan with a No Dues Certificate (NDC).',
];

export const LENDER_LINKS = [
  {
    label: 'SBI Settlement',
    href: '/loan-settlement/sbi'
  },
  {
    label: 'Axis Bank Settlement',
    href: '/loan-settlement/axis-bank'
  },
  {
    label: 'Union Bank OTS',
    href: '/loan-settlement/union-bank'
  },
  {
    label: 'Piramal Finance',
    href: '/loan-settlement/piramal-finance'
  },
  {
    label: 'mPokket Relief',
    href: '/loan-settlement-by-bank/mpokket'
  },
  {
    label: 'Snapmint Settlement',
    href: '/loan-settlement-by-bank/snapmint'
  },
  {
    label: 'True Balance',
    href: '/loan-settlement-by-bank/true-balance'
  },
  {
    label: 'Muthoot Finance',
    href: '/loan-settlement-by-bank/muthoot-finance'
  },
  {
    label: 'Navi Finserv',
    href: '/services/nbfc-loan-settlement/banks/navi'
  },
  {
    label: 'DMI Finance',
    href: '/services/credit-card-settlement/banks/dmi-finance-pvt-ltd'
  },
  {
    label: 'Rupee112 Relief',
    href: '/loan-settlement-by-bank/rupee-112'
  },
  {
    label: 'InCred Settlement',
    href: '/loan-settlement-by-bank/incred'
  },
  {
    label: 'Loans for CIBIL Defaulters',
    href: '/which-bank-provide-personal-loan-for-cibil-defaulters'
  },
  {
    label: 'RBI July 2026 Recovery Guidelines',
    href: '/rbi-july-2026-recovery-guidelines'
  },
  {
    label: 'Mudra Loan Settlement Legal Help',
    href: '/mudra-loan-settlement-legal-help'
  },
  {
    label: 'NRI Loan Default Settlement',
    href: '/nri-loan-default-india-settlement-from-abroad'
  }
];

export const VALUES: { title: string; text: string; pic: PicName }[] = [
  {
    title: 'Integrity and Compliance',
    text: 'We provide honest guidance and complete legal protection. Every settlement strictly follows RBI guidelines and banking rules.',
    pic: 'shield'
  },
  {
    title: 'Client Dignity First',
    text: 'We treat every client with respect. Our team protects you from harassment and gives you a calm path to financial relief.',
    pic: 'heart'
  },
  {
    title: 'Expert Negotiation',
    text: 'Our experienced advocates negotiate directly with lenders to secure large waivers on your outstanding balances.',
    pic: 'talk'
  },
  {
    title: 'Transparency',
    text: 'You receive clear communication from start to finish. We ensure zero hidden fees and no confusing jargon.',
    pic: 'eye'
  },
  {
    title: 'Financial Empowerment',
    text: 'We help you rebuild your credit score and maintain a secure, debt-free financial future.',
    pic: 'rise'
  },
  {
    title: 'Results-Oriented',
    text: 'We work to secure formal settlement letters and official No Dues Certificates from your lenders.',
    pic: 'noc'
  }
];

export const YEARS = [
  {
    year: '2021',
    title: 'The Beginning',
    text: 'CredSettle was founded to give borrowers a dignified path to debt relief through RBI compliance and empathetic client care.'
  },
  {
    year: '2022',
    title: 'Strengthening Our Foundation',
    text: 'We expanded our legal team and compliance framework to ensure every settlement meets strict legal standards.'
  },
  {
    year: '2023',
    title: 'Building Trust and Excellence',
    text: 'This year brought strong growth in settled accounts. We refined our negotiation methods to deliver better outcomes for borrowers.'
  },
  {
    year: '2024',
    title: 'Expanding Our Reach',
    text: 'We expanded our services across India to help more clients achieve debt relief through ethical, RBI-compliant settlements.'
  },
  {
    year: '2025',
    title: 'A New Chapter for You',
    text: 'Our journey continues with a focus on your future. We provide legal solutions that clear your debt and restore your peace of mind.'
  }
];

export const STATES = [
  'Andaman and Nicobar Islands',
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Lakshadweep',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Other'
];

export const DISCLAIMER = 'CredSettle is a debt settlement support service with legal partner AMA Legal Solutions, Gurugram, Haryana. CredSettle is not a bank, NBFC or lender: we do not give loans or credit cards. We help people negotiate the dues they already owe to their existing lenders. A settlement is not guaranteed, and each lender decides its own terms.';

export const FOOTER_COMPANY = [
  {
    label: 'About Us',
    href: '/about'
  },
  {
    label: 'Services',
    href: '/services'
  },
  {
    label: 'Contact Us',
    href: '/contact'
  },
  {
    label: 'Resources',
    href: '/resources'
  },
  {
    label: 'Financial Tools',
    href: '/tools'
  },
  {
    label: 'Settlement Calculator',
    href: '/tools/loan-settlement-calculator'
  },
  {
    label: 'Loan Settlement',
    href: '/loan-settlement'
  },
  {
    label: 'Loan Settlement by Bank',
    href: '/loan-settlement-by-bank'
  },
  {
    label: 'Loan Settlement by City',
    href: '/loan-settlement-by-city'
  },
  {
    label: 'HTML Sitemap',
    href: '/sitemap'
  },
  {
    label: 'Card Minimum Due Calculator',
    href: '/tools/credit-card-minimum-due-calculator'
  },
  {
    label: 'Multi-Card Payoff Planner',
    href: '/tools/multiple-credit-card-payoff-vs-settlement-calculator'
  }
];

export const FOOTER_SERVICES = [
  {
    label: 'Personal Loan',
    href: '/services/personal-loan-settlement'
  },
  {
    label: 'Credit Card',
    href: '/services/credit-card-settlement'
  },
  {
    label: 'Business Loan',
    href: '/services/business-loan-settlement'
  },
  {
    label: 'Car Loan',
    href: '/services/car-loan-settlement'
  },
  {
    label: 'Two-Wheeler / Bike Loan',
    href: '/two-wheeler-bike-loan-settlement'
  },
  {
    label: 'Anti Harassment',
    href: '/services/anti-harassment'
  },
  {
    label: 'Credit Score Improvement',
    href: '/services/credit-score-builder'
  },
  {
    label: 'Multi-App Settlement (₹3L+)',
    href: '/multiple-app-loans-settlement-total-above-3-lakh'
  },
  {
    label: 'PSU Bank OTS 2027 Guide',
    href: '/psu-bank-ots-deadline-march-31-2027'
  },
  {
    label: 'Credit Card Settlement by Bank',
    href: '/credit-card-settlement-by-bank'
  }
];
