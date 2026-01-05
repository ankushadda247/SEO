
export interface TagInfo {
  text: string;
  volume: 'High' | 'Medium' | 'Low';
  competition: number; // 0-100, where 0 is easy and 100 is hard
  rankPotential: number; // 0-100
  isRanked?: boolean;
  isHighVolumeRanked?: boolean;
}

export interface TagAuditItem {
  tag: string;
  action: 'Priority #1' | 'Priority #2-5' | 'Keep' | 'Replace' | 'Remove';
  reason: string;
}

export interface ThumbnailAnalysis {
  visualScore: number;
  pros: string[];
  cons: string[];
  recommendation: string;
}

export interface CompetitorIntelligence {
  topCompetitorTags: string[];
  overlapAnalysis: string;
  gapOpportunities: TagInfo[];
}

export interface KeywordSynergyMetric {
  keyword: string;
  titleDensity: number; 
  descriptionDensity: number;
  tagPresence: boolean;
  status: 'Optimized' | 'Underutilized' | 'Overutilized';
}

export interface SEOChecklist {
  tagCount: number; // 0-5
  tripledKeywords: number; // 0-5
  keywordsInTitle: number; // 0-5
  keywordsInDescription: number; // 0-5
  tagVolume: number; // 0-5
  rankedTags: number; // 0-5
  highVolumeRankedTags: number; // 0-5
}

export interface SearchIntentAnalysis {
  intentType: 'Informational' | 'Navigational' | 'Transactional' | 'Commercial';
  description: string;
  alignmentStrategy: string;
}

export interface SEOResult {
  suggestedTitles: string[];
  optimizedDescription: string;
  hashtags: string[];
  tags: TagInfo[];
  tagAudit?: TagAuditItem[];
  trendingKeywords: string[];
  competitorInsights: string;
  thumbnailAnalysis?: ThumbnailAnalysis;
  competitorIntelligence: CompetitorIntelligence;
  keywordSynergy: KeywordSynergyMetric[];
  checklist: SEOChecklist;
  searchIntentAnalysis: SearchIntentAnalysis;
  seoScore: number; // 0-100
  searchGroundingSources: GroundingSource[];
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
