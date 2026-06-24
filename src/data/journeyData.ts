import { MonthEvent, Agent, ImpactStat } from '../types';

export const journeyMonths: MonthEvent[] = [
  {
    name: 'January 2024',
    label: 'Month 1 of 6',
    transactions: [
      { name: 'HDFC Salary credit', category: 'Income', amount: '+₹45,000', type: 'credit' },
      { name: 'Amazon', category: 'Shopping', amount: '-₹2,340', type: 'debit' },
      { name: 'Zomato', category: 'Food', amount: '-₹480', type: 'debit' },
      { name: 'Rent payment', category: 'Housing', amount: '-₹12,000', type: 'debit' },
    ],
    aiTag: 'First salary detected',
    aiMessage: "Congratulations on your first salary, Rahul! Investing ₹5,000 monthly could build ₹1.2 Cr wealth in 25 years. Start a SIP today?",
    aiAction: 'Start SIP — one tap',
    agentTriggered: 'Opportunity Agent',
  },
  {
    name: 'March 2024',
    label: 'Month 2 of 6',
    transactions: [
      { name: 'Swiggy / Zomato', category: 'Food delivery', amount: '-₹6,200', type: 'debit' },
      { name: 'BookMyShow', category: 'Entertainment', amount: '-₹1,800', type: 'debit' },
      { name: 'Myntra', category: 'Shopping', amount: '-₹4,500', type: 'debit' },
      { name: 'Salary credit', category: 'Income', amount: '+₹45,000', type: 'credit' },
    ],
    aiTag: 'Lifestyle inflation alert',
    aiMessage: 'Your discretionary spending rose 42% this month. At this rate, savings drop below your goal. Want a personalised budget plan?',
    aiAction: 'See budget plan',
    agentTriggered: 'Risk Agent',
  },
  {
    name: 'May 2024',
    label: 'Month 3 of 6',
    transactions: [
      { name: 'IndiGo Airlines', category: 'Travel', amount: '-₹8,400', type: 'debit' },
      { name: 'Booking.com — Bali', category: 'Hotel', amount: '-₹14,200', type: 'debit' },
      { name: 'Visa application fee', category: 'Travel', amount: '-₹1,500', type: 'debit' },
      { name: 'Salary credit', category: 'Income', amount: '+₹45,000', type: 'credit' },
    ],
    aiTag: 'International travel detected',
    aiMessage: 'International trip to Bali detected! Activate your SBI Forex card for zero markup. Travel insurance available at ₹699 — covers medical + cancellation.',
    aiAction: 'Activate Forex card',
    agentTriggered: 'Spending Agent',
  },
  {
    name: 'August 2024',
    label: 'Month 4 of 6',
    transactions: [
      { name: 'Tanishq Jewellers', category: 'Jewelry', amount: '-₹42,000', type: 'debit' },
      { name: 'Kalyan Caterers', category: 'Events', amount: '-₹25,000', type: 'debit' },
      { name: 'WeddingWire booking', category: 'Venue', amount: '-₹18,000', type: 'debit' },
      { name: 'Salary credit', category: 'Income', amount: '+₹45,000', type: 'credit' },
    ],
    aiTag: 'Wedding signals detected',
    aiMessage: 'Planning a wedding, Rahul? SBI Wedding Loan up to ₹20 lakhs at 10.5% p.a. Instant approval, zero processing fee this month.',
    aiAction: 'Check loan eligibility',
    agentTriggered: 'Opportunity Agent',
  },
  {
    name: 'October 2024',
    label: 'Month 5 of 6',
    transactions: [
      { name: 'NoBroker — Whitefield', category: 'New rent', amount: '-₹18,000', type: 'debit' },
      { name: 'Packers & Movers', category: 'Relocation', amount: '-₹8,500', type: 'debit' },
      { name: 'SIP auto-debit', category: 'Investment', amount: '-₹7,000', type: 'debit' },
      { name: 'Salary credit', category: 'Income', amount: '+₹52,000', type: 'credit' },
    ],
    aiTag: 'Relocation + income growth',
    aiMessage: 'You moved to Whitefield and got a raise! Your home loan eligibility is now ₹38 lakhs. EMI would be ₹34,200/month — less than your current rent.',
    aiAction: 'Start home loan application',
    agentTriggered: 'Goal Agent',
  },
  {
    name: 'December 2024',
    label: 'Month 6 of 6',
    transactions: [
      { name: 'SBI MF — SIP', category: 'Investment', amount: '-₹7,000', type: 'debit' },
      { name: 'PPF contribution', category: 'Savings', amount: '-₹5,000', type: 'debit' },
      { name: 'Savings balance', category: 'Account', amount: '+₹2.1 L', type: 'credit' },
      { name: 'Salary credit', category: 'Income', amount: '+₹52,000', type: 'credit' },
    ],
    aiTag: 'Wealth milestone reached',
    aiMessage: 'Outstanding, Rahul! You\'ve built ₹2.1 lakhs in savings in one year. Your AI wealth forecast: ₹1.8 Cr corpus by age 48 if you stay consistent.',
    aiAction: 'View 10-year roadmap',
    agentTriggered: 'Engagement Agent',
  },
];

export const agents: Agent[] = [
  {
    name: 'Spending Agent',
    description: 'Tracks habits & categories',
    icon: '📊',
    color: '#185FA5',
    bgColor: '#E6F1FB',
  },
  {
    name: 'Goal Agent',
    description: 'Monitors savings milestones',
    icon: '🎯',
    color: '#3B6D11',
    bgColor: '#EAF3DE',
  },
  {
    name: 'Risk Agent',
    description: 'Detects financial stress',
    icon: '🛡️',
    color: '#A32D2D',
    bgColor: '#FCEBEB',
  },
  {
    name: 'Opportunity Agent',
    description: 'Finds offers & investments',
    icon: '💡',
    color: '#854F0B',
    bgColor: '#FAEEDA',
  },
  {
    name: 'Engagement Agent',
    description: 'Personalised outreach',
    icon: '🤖',
    color: '#534AB7',
    bgColor: '#EEEDFE',
  },
];

export const impactStats: ImpactStat[] = [
  { value: '4.2 Cr', label: 'Customers proactively engaged' },
  { value: '₹1,200 Cr', label: 'Additional investments triggered' },
  { value: '68%', label: 'Reduction in loan defaults' },
];
