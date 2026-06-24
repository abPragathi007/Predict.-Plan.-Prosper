export interface Transaction {
  name: string;
  category: string;
  amount: string;
  type: 'credit' | 'debit';
}

export interface MonthEvent {
  name: string;
  label: string;
  transactions: Transaction[];
  aiTag: string;
  aiMessage: string;
  aiAction: string;
  agentTriggered: string;
}

export interface Agent {
  name: string;
  description: string;
  icon: string;
  color: string;
  bgColor: string;
}

export interface ImpactStat {
  value: string;
  label: string;
}
