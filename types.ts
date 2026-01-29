
export interface ClientData {
  id: string | number;
  user?: string;
  rus?: number;
  job?: string;
  total_wealth: number;
}

export interface EconomicReport {
  summary: string;
  topTrend: string;
  inequalityScore: string;
}
