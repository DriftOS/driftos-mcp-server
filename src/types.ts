export type RouteAction = 'BRANCH' | 'STAY' | 'ROUTE';

export interface RouteResult {
  action: RouteAction;
  branchId: string;
  branchTopic: string;
  targetBranchId?: string;
  reason: string;
  confidence: number;
}

export interface Branch {
  id: string;
  topic: string;
  messageCount: number;
  facts: Fact[];
  isActive: boolean;
  createdAt: string;
}

export interface Fact {
  key: string;
  value: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export interface ConversationContext {
  branch: string;
  messages: Message[];
  allFacts: {
    branch: string;
    facts: Fact[];
  }[];
}
