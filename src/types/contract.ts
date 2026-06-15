export type ContractType = 'rental' | 'employment' | 'living' | 'other';
export type CategoryType = 'money' | 'dates' | 'rules' | 'rights' | 'warnings' | 'people' | 'end';
export type ImportanceLevel = 'high' | 'medium' | 'low';

export interface ContractSection {
  id: string;
  category: CategoryType;
  icon: string;
  title: string;
  simpleText: string;
  keyPoints: string[];
  importance: ImportanceLevel;
  isWarning: boolean;
}

export interface ContractWarning {
  icon: string;
  text: string;
}

export interface ContractAnalysis {
  contractType: ContractType;
  contractTitle: string;
  summary: string;
  sections: ContractSection[];
  warnings: ContractWarning[];
  goodThings: string[];
  thingsToAsk: string[];
}
