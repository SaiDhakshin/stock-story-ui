export interface TimelineItem {
  year: string;
  event: string;
}

export interface History {
  origin_story: string;
  milestones: TimelineItem[];
  strategic_importance: string[];
  current_relevance: string;
}

export interface Financials {
  company_name: string;
  market_cap: number;
  sector: string;
  industry: string;
  pe_ratio: number;
  business_summary: string;
}

export interface ResearchResponse {
  company: string;
  ticker: string;

  story: string;
  summary: string;
  moat: string;
  risks: string;
  future: string;
  report: string;

  news: string[];

  timeline: TimelineItem[];

  history: History;

  financials: Financials;

  future_sources: string[];
}