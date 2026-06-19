export interface IdentifiedCompany {
  name: string;
  stockCode: string;
  exchange: string;
  industry: string;
}

export interface DisputeWord {
  word: string;
  category: "speculation" | "negative" | "unverified";
  count: number;
}

export interface IdentifyResult {
  companies: IdentifiedCompany[];
  disputeWords: DisputeWord[];
}

export interface SentimentItem {
  title: string;
  source: string;
  sentiment: "positive" | "neutral" | "negative";
  date: string;
}

export interface HeatPoint {
  date: string;
  score: number;
}

export interface SentimentOverview {
  company: string;
  heatTrend: HeatPoint[];
  topSentiments: SentimentItem[];
}

export interface SourceTrace {
  id: string;
  title: string;
  channel: string;
  channelIcon: string;
  publishTime: string;
  isOriginal: boolean;
  similarity: number;
  isRepost: boolean;
  children: SourceTrace[];
}

export interface MatchedClaim {
  articleClaim: string;
  officialStatement: string;
  consistent: boolean;
}

export interface AnnouncementMatch {
  id: string;
  type: "company_announcement" | "regulatory_inquiry" | "interactive_reply";
  title: string;
  date: string;
  summary: string;
  matchScore: number;
  matchedClaims: MatchedClaim[];
}

export interface WordingRisk {
  originalWord: string;
  riskLevel: "high" | "medium" | "low";
  suggestions: string[];
  reason: string;
  position: {
    start: number;
    end: number;
  };
}

export type ActivePanel = "main" | "source" | "announcement" | "wording";
