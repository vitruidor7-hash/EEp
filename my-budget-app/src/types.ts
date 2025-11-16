export type TransactionType = 'income' | 'expense';

export type Category = string;

export type RecurrenceFrequency = 'monthly';

export interface Transaction {
  id: number;
  description: string;
  amount: number;
  type: TransactionType;
  category: Category;
  date: string;
  recurringId?: number;
  recurring?: {
    frequency: RecurrenceFrequency;
    originalDate: string;
    nextDueDate: string;
  }
}

export interface Goal {
  id: number;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate?: string;
  priority?: 'baixa' | 'media' | 'alta';
  status: 'ativa' | 'concluída';
}

export interface ChatMessage {
    id: string;
    role: 'user' | 'model';
    text: string;
}
